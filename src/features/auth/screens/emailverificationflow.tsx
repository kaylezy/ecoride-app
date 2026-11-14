import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { authApi } from "../api/apiClient";
import EmailVerificationForm from "../components/emailverificationform";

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

  const handleVerify = async (code: string) => {
    if (code.length !== 4) {
      Alert.alert("Error", "Please enter the full 4-digit code.");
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

        Alert.alert(
          "Success",
          response.message || "Email verified successfully.",
        );
        router.replace({
          pathname: "/verification-complete",
          params: { selectedRole },
        });
        return;
      }

      Alert.alert(
        "Verification Error",
        response.message || "Verification failed.",
      );
    } catch (error: any) {
      // Log the full error to the console for debugging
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

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Email Verification</Text>
        <Text style={styles.subtitle}>
          Enter the 4 digit verification code that was sent to you {email}
        </Text>

        <EmailVerificationForm
          email={email}
          onContinue={handleVerify}
          onResend={() => {
            Alert.alert(
              "Info",
              "Please check your inbox for the latest verification code.",
            );
          }}
          loading={isVerifying}
        />

        {isVerifying ? (
          <Text style={styles.loadingText}>Verifying...</Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#c7c6c6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  backIcon: {
    fontSize: 36,
    color: "#111827",
  },
  content: {
    flex: 1,
    marginTop: 20,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 24,
    marginBottom: 40,
  },
  loadingText: {
    marginTop: 12,
    textAlign: "center",
    color: "#34A853",
    fontFamily: "medium",
  },
});

export default EmailVerificationFlow;
