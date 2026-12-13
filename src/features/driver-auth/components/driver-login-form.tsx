import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { DriverAuthInput } from "./driver-auth-input";

interface DriverLoginFormProps {
  onLogin: (
    identifier: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>;
  onForgotPassword: () => void;
  onSignup: () => void;
  loading: boolean;
}

export function DriverLoginForm({
  onLogin,
  onForgotPassword,
  onSignup,
  loading,
}: DriverLoginFormProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const loadRememberedDriverId = async () => {
      try {
        const savedDriverId = await AsyncStorage.getItem("rememberedDriverId");
        if (savedDriverId) {
          setIdentifier(savedDriverId);
          setRememberMe(true);
        }
      } catch (error) {
        console.error(
          "[DriverLoginForm] Failed to load remembered Driver ID:",
          error,
        );
      }
    };

    loadRememberedDriverId();
  }, []);

  const handleSubmit = async () => {
    if (!identifier.trim() || !password) {
      Alert.alert(
        "Missing information",
        "Enter your email, phone number or Driver ID and password.",
      );
      return;
    }
    await onLogin(identifier.trim(), password, rememberMe);
  };

  return (
    <ScrollView style={styles.form}>
      <DriverAuthInput
        label="Email, phone number or Driver ID"
        placeholder="Enter email, phone number or Driver ID"
        value={identifier}
        onChangeText={setIdentifier}
        autoCapitalize="none"
        autoComplete="username"
      />
      <DriverAuthInput
        label="Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        password
        autoComplete="current-password"
      />

      <View style={styles.optionsRow}>
        <TouchableOpacity
          style={styles.rememberRow}
          onPress={() => setRememberMe((current) => !current)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: rememberMe }}
        >
          <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
            {rememberMe ? (
              <Ionicons name="checkmark" size={11} color="#FFFFFF" />
            ) : null}
          </View>
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onForgotPassword} accessibilityRole="button">
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.submitButton, loading && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={loading}
        accessibilityRole="button"
      >
        <Text style={styles.submitButtonText}>
          {loading ? "Logging in..." : "Login"}
        </Text>
      </TouchableOpacity>

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Don&apos;t have an account?</Text>
        <TouchableOpacity onPress={onSignup} accessibilityRole="button">
          <Text style={styles.switchLink}> Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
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
  );
}

const styles = StyleSheet.create({
  form: { width: "100%", paddingTop: 2 },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: -1,
    marginBottom: 15,
  },
  rememberRow: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 13,
    height: 13,
    borderWidth: 1,
    borderColor: "#7B8380",
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 5,
  },
  checkboxChecked: { backgroundColor: "#34A853", borderColor: "#34A853" },
  rememberText: { fontFamily: "regular", fontSize: 14, color: "#222B28" },
  forgotText: { fontFamily: "regular", fontSize: 14, color: "#34A853" },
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
    fontFamily: "bold",
    fontSize: 14,
    paddingHorizontal: 6,
    color: "#34A853",
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 28,
    marginBottom: 20,
  },
  line: { height: 1, flex: 1, backgroundColor: "#E5E7EB" },
  orText: { fontFamily: "regular", fontSize: 9, color: "#9CA3AF" },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
  },
  googleIcon: { width: 28, height: 28 },
  appleIcon: { width: 27, height: 31 },
});
