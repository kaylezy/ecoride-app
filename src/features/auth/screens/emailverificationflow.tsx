import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { authApi } from "../api/apiClient";
import EmailVerificationForm from "../components/emailverificationform";
import VerificationCodeSentModal from "../components/verification-code-sent-modal";

const CODE_EXPIRY_SECONDS = 10 * 60;

const EmailVerificationFlow = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{
    email?: string;
    selectedRole?: string;
    password?: string;
  }>();
  const email = params.email ?? "user@example.com";
  const selectedRole = params.selectedRole ?? "PASSENGER";
  const password = params.password ?? "";
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(
    CODE_EXPIRY_SECONDS,
  );
  const [showCodeSentModal, setShowCodeSentModal] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    if (secondsRemaining === 0) return undefined;
    const timeout = setTimeout(
      () => setSecondsRemaining((current) => Math.max(0, current - 1)),
      1000,
    );
    return () => clearTimeout(timeout);
  }, [secondsRemaining]);

  const handleVerify = async (code: string) => {
    if (code.length !== 4) {
      Alert.alert("Error", "Please enter the full 4-digit code that was sent to your email.");
      return;
    }

    setIsVerifying(true);

    try {
      const response = await authApi.verifyEmail({
        email: email.toLowerCase(),
        code,
      });

      if (response.success) {
        if (password) {
          try {
            const loginResponse = await authApi.login({
              email: email.toLowerCase(),
              password,
            });
            const payload = (loginResponse as any)?.data ?? loginResponse;
            const token = payload?.token || payload?.accessToken;
            const user = payload?.user ?? {
              email: email.toLowerCase(),
              role: selectedRole,
            };

            if (token) {
              await AsyncStorage.setItem("userToken", String(token));
              await AsyncStorage.setItem("userData", JSON.stringify(user));
            }
          } catch (loginError) {
            console.warn(
              "[EmailVerificationFlow] auto-login after verification failed:",
              loginError,
            );
          }
        }

        if (selectedRole.toUpperCase() === "DRIVER") {
          router.replace("/(auth)/(driver)/driver-verification");
        } else {
          router.replace({
            pathname: "/verification-complete",
            params: { selectedRole },
          });
        }
        return;
      }

      Alert.alert(
        "Verification Error",
        response.message || "Verification failed.",
      );
    } catch (error: any) {
      console.error(
        "[EmailVerificationFlow] Verification request failed:",
        error,
      );

      const responseData = error.response?.data;
      let errorMessage =
        "Verification failed. Please check the code and try again.";

      if (responseData) {
        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData.message) {
          errorMessage = responseData.message;
        } else {
          errorMessage = JSON.stringify(responseData);
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert("Verification Error", errorMessage);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (isResending || isVerifying) return;

    setIsResending(true);
    try {
      const response = await authApi.resendEmailVerificationCode({
        email: email.toLowerCase(),
      });

      if (!response.success) {
        Alert.alert(
          "Unable to resend code",
          response.message || "Please try again.",
        );
        return;
      }

      setSecondsRemaining(CODE_EXPIRY_SECONDS);
      setFormKey((current) => current + 1);
      setShowCodeSentModal(true);
    } catch (error: any) {
      console.error(
        "[EmailVerificationFlow] Failed to resend verification code:",
        error,
      );
      const message =
        error.response?.data?.message ||
        error.message ||
        "Please try again in a moment.";
      Alert.alert("Unable to resend code", message);
    } finally {
      setIsResending(false);
    }
  };

  const closeCodeSentModal = useCallback(
    () => setShowCodeSentModal(false),
    [],
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Verify your Number</Text>
        <Text style={styles.subtitle}>
          Enter the 4 digit verification code that was sent to {email}.
        </Text>

        <EmailVerificationForm
          key={formKey}
          onContinue={handleVerify}
          onResend={handleResend}
          loading={isVerifying}
          resending={isResending}
          secondsRemaining={secondsRemaining}
        />
      </View>

      <VerificationCodeSentModal
        visible={showCodeSentModal}
        email={email}
        onClose={closeCodeSentModal}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    height: 42,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  backIcon: {
    fontSize: 30,
    lineHeight: 32,
    color: "#111827",
  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 24,
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 14,
    lineHeight: 15,
    color: "#374151",
  },
});

export default EmailVerificationFlow;
