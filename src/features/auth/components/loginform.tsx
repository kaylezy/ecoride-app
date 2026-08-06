import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomButton from "../../../components/button";
import TextInputField from "../../../components/textinput";

type LoginFormProps = {
  onLogin: (payload: {
    email?: string;
    phone?: string;
    password: string;
  }) => void | Promise<void>;
  onForgotPassword: () => void;
  onSignup: () => void;
  loading?: boolean;
};

const LoginForm = ({
  onLogin,
  onForgotPassword,
  onSignup,
  loading = false,
}: LoginFormProps) => {
  const [mode, setMode] = useState<"phone" | "email">("email");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    if (mode === "email") {
      if (!email.trim() || !password.trim()) {
        Alert.alert("Error", "Please enter your email and password.");
        return;
      }

      await onLogin({
        email: email.trim().toLowerCase(),
        password,
      });
      return;
    }

    if (!phone.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter your phone number and password.");
      return;
    }

    // Format phone to Nigerian local format if needed
    const formattedPhone = phone.trim().startsWith("0")
      ? phone.trim()
      : `0${phone.trim()}`;

    await onLogin({
      phone: formattedPhone,
      password,
    });
  };

  return (
    <View style={styles.form}>
      {/* Mode Switcher */}
      <View style={styles.modeSwitcher}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            mode === "phone" && styles.modeButtonActive,
          ]}
          onPress={() => setMode("phone")}
        >
          <Text
            style={[styles.modeText, mode === "phone" && styles.modeTextActive]}
          >
            Phone number
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.modeButton,
            mode === "email" && styles.modeButtonActive,
          ]}
          onPress={() => setMode("email")}
        >
          <Text
            style={[styles.modeText, mode === "email" && styles.modeTextActive]}
          >
            Email
          </Text>
        </TouchableOpacity>
      </View>

      {/* Input Fields */}
      {mode === "phone" ? (
        <TextInputField
          label="Phone number"
          placeholder="801 234 5678"
          value={phone}
          keyboardType="phone-pad"
          onChangeText={setPhone}
          prefix={
            <View style={styles.phonePrefix}>
              <TouchableOpacity style={styles.flagContainer}>
                <Image
                  source={{ uri: "https://flagcdn.com/w40/ng.png" }}
                  style={styles.flag}
                />
                <Text style={styles.arrow}>
                  <Ionicons name="chevron-down" size={18} color="black" />
                </Text>
              </TouchableOpacity>
              <View style={styles.countryCode}>
                <Text>+</Text>
                <Text>234</Text>
              </View>
              <View style={styles.divider} />
            </View>
          }
        />
      ) : (
        <TextInputField
          label="Email address"
          placeholder="Enter email address"
          value={email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmail}
        />
      )}

      <TextInputField
        label="Password"
        placeholder="Enter your Password"
        value={password}
        secureTextEntry={!showPassword}
        onChangeText={setPassword}
        suffix={
          <TouchableOpacity onPress={() => setShowPassword((v) => !v)}>
            <Text style={styles.eyeText}>
              {showPassword ? (
                <Feather name="eye-off" size={18} color="#111827" />
              ) : (
                <Feather name="eye" size={18} color="#111827" />
              )}
            </Text>
          </TouchableOpacity>
        }
      />

      {/* Forgot Password */}
      <TouchableOpacity style={styles.forgotRow} onPress={onForgotPassword}>
        <Text style={styles.forgotText}>Forgot password?</Text>
      </TouchableOpacity>

      {/* Submit Button */}
      <CustomButton
        text={loading ? "Logging in..." : "Login"}
        onPress={handleSubmit}
        disabled={loading}
      />

      {/* Social Logins */}
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>or continue with</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.socialButton}>
        <Image
          style={{ resizeMode: "cover", height: 16, width: 16 }}
          source={require("../../../../assets/images/google-logo.png")}
        />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Image
          style={{ resizeMode: "cover", height: 16, width: 16 }}
          source={require("../../../../assets/images/apple-logo.png")}
        />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      {/* Sign Up Footer */}
      <View style={styles.signupRow}>
        <Text style={styles.noAccountText}>Don't have an account?</Text>
        <TouchableOpacity onPress={onSignup}>
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: { width: "100%", alignItems: "center" },
  modeSwitcher: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 50,
    padding: 2,
    marginBottom: 24,
    borderColor: "#34A853",
    borderWidth: 1,
    width: 240,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 50,
    alignItems: "center",
  },
  modeButtonActive: { backgroundColor: "#34A853" },
  modeText: { fontFamily: "medium", color: "#111827" },
  modeTextActive: { color: "#FFFFFF" },
  phonePrefix: { flexDirection: "row", alignItems: "center" },
  flagContainer: { flexDirection: "row", alignItems: "center", marginRight: 8 },
  flag: { width: 24, height: 16, borderRadius: 2 },
  arrow: { marginLeft: 8, fontSize: 12, color: "#6B7280" },
  countryCode: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  divider: { width: 1, height: 24, backgroundColor: "#D1D5DB", marginRight: 8 },
  eyeText: { fontFamily: "medium", color: "#111827", fontSize: 14 },
  forgotRow: { alignSelf: "flex-end", marginBottom: 16 },
  forgotText: { fontFamily: "medium", color: "#34A853", fontSize: 14 },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  line: { flex: 1, height: 1, backgroundColor: "#D1D5DB" },
  orText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  socialButton: {
    flexDirection: "row",
    backgroundColor: "#EAEAEA",
    paddingVertical: 14,
    borderRadius: 50,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: 56,
    gap: 10,
  },
  socialText: { fontFamily: "medium", color: "#111827", fontSize: 16 },
  signupRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  noAccountText: {
    fontFamily: "regular",
    color: "#111827",
    marginRight: 6,
    fontSize: 16,
  },
  signupText: { fontFamily: "medium", color: "#34A853", fontSize: 16 },
});

export default LoginForm;
