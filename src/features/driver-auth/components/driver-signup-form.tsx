import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { driverAuthApi } from "../api/driverAuthApi";
import { DriverAuthInput } from "./driver-auth-input";

interface DriverSignupFormProps {
  onLogin: () => void;
}

const getErrorMessage = (error: unknown) => {
  if (typeof error !== "object" || error === null) {
    return "Registration failed. Please try again.";
  }

  if (
    "response" in error &&
    typeof error.response === "object" &&
    error.response
  ) {
    const response = error.response;
    if (
      "data" in response &&
      typeof response.data === "object" &&
      response.data
    ) {
      const data = response.data;
      if ("message" in data && typeof data.message === "string") {
        return data.message;
      }
    }
  }

  if ("message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "Registration failed. Please try again.";
};

export function DriverSignupForm({ onLogin }: DriverSignupFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    const digits = phone.replace(/\D/g, "");
    if (!normalizedEmail || !digits || !password || !confirmPassword) {
      Alert.alert("Missing information", "Complete all fields to continue.");
      return;
    }
    if (!normalizedEmail.includes("@")) {
      Alert.alert("Invalid email", "Enter a valid email address.");
      return;
    }
    if (digits.length < 10) {
      Alert.alert("Invalid phone number", "Enter a valid phone number.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Please confirm your Passwords again.");
      return;
    }

    const phoneNumber = digits.startsWith("0") ? digits : `0${digits}`;
    setLoading(true);
    try {
      const response = await driverAuthApi.register({
        email: normalizedEmail,
        phoneNumber,
        password,
        confirmPassword,
        role: "DRIVER",
      });

      if (!response.success) {
        Alert.alert(
          "Registration failed",
          response.message || "Please check your information and try again.",
        );
        return;
      }

      router.push({
        pathname: "/email-verification",
        params: {
          email: normalizedEmail,
          selectedRole: "DRIVER",
          password,
          confirmPassword,
        },
      });
    } catch (error: unknown) {
      console.error("[DriverSignupForm] Registration failed:", error);
      Alert.alert("Registration failed", getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <DriverAuthInput
          label="Email address"
          placeholder="Enter email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <DriverAuthInput
          label="Phone number"
          placeholder="801 234 5678"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          autoComplete="tel"
          leading={
            <View style={styles.phonePrefix}>
              <Text style={styles.flag}>🇳🇬</Text>
              <Ionicons
                name="chevron-down"
                size={12}
                color="#6B7280"
                style={styles.chevron}
              />
              <Text style={styles.countryCode}>+234</Text>
              <View style={styles.phoneDivider} />
            </View>
          }
        />

        <DriverAuthInput
          label="Password"
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          password
          autoComplete="new-password"
        />

        <DriverAuthInput
          label="Confirm Password"
          placeholder="Enter confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          password
          autoComplete="new-password"
        />

        <Text style={styles.terms}>
          By signing up, you agree to our Terms &amp; Conditions, acknowledge
          our {"\n"}
          Privacy Policy, and confirm you&apos;re over 18.
        </Text>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.disabledButton]}
          onPress={handleSignup}
          disabled={loading}
          accessibilityRole="button"
        >
          <Text style={styles.submitButtonText}>
            {loading ? "Creating account..." : "Sign Up"}
          </Text>
        </TouchableOpacity>

        {/* Delete for later */}
        {/* <TouchableOpacity
          style={[styles.submitButton, loading && styles.disabledButton]}
          // onPress={() => router.push("/email-verification")}
          onPress={() => router.push("/(driver-tabs)")}
          disabled={loading}
          accessibilityRole="button"
        >
          <Text style={styles.submitButtonText}>
            {loading ? "Creating account..." : "Verify email"}
          </Text>
        </TouchableOpacity> */}

        <View style={styles.switchRow}>
          <Text style={styles.switchText}>Already have an account?</Text>
          <TouchableOpacity onPress={onLogin} accessibilityRole="button">
            <Text style={styles.switchLink}> Log In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.socialRow}>
          <View accessibilityLabel="Google">
            <Image
              source={require("../../../../assets/images/google-logo.png")}
              style={styles.googleIcon}
              resizeMode="contain"
            />
          </View>
          <View accessibilityLabel="Facebook">
            <Ionicons name="logo-facebook" size={34} color="#1877F2" />
          </View>
          <View accessibilityLabel="Apple">
            <Image
              source={require("../../../../assets/images/apple-logo.png")}
              style={styles.appleIcon}
              resizeMode="contain"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingTop: 14, paddingBottom: 18 },
  phonePrefix: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
  },
  flag: { fontSize: 18 },
  chevron: { marginHorizontal: 4 },
  countryCode: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#374151",
    marginRight: 12,
  },
  phoneDivider: { width: 1, height: 22, backgroundColor: "#D1D5DB" },
  terms: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#5a5b5b",
    marginTop: 16,
    marginBottom: 12,
  },
  submitButton: {
    minHeight: 50,
    borderRadius: 9,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: { opacity: 0.65 },
  submitButtonText: { fontFamily: "bold", fontSize: 14, color: "#FFFFFF" },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  switchText: { fontFamily: "regular", fontSize: 14, color: "#111827" },
  switchLink: {
    fontFamily: "medium",
    fontSize: 14,
    paddingHorizontal: 6,
    color: "#34A853",
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
    marginTop: 34,
  },
  googleIcon: { width: 28, height: 28 },
  appleIcon: { width: 27, height: 31 },
});
