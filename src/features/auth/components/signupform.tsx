import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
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

import CustomButton from "../../../components/button";
import TextInputField from "../../../components/textinput";
import { authApi } from "../api/apiClient";

type SignupFormProps = {
  onLogin: () => void;
  selectedRole?: string;
};

const SignupForm = ({ onLogin, selectedRole }: SignupFormProps) => {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form Submission Handler
  const handleSignUp = async () => {
    // 1. Basic Frontend Validations
    if (!firstName || !lastName || !email || !phone || !password) {
      Alert.alert("Error", "Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    // 2. Format phone number to national standard (e.g., 08012345678)[cite: 1]
    const formattedPhone = phone.startsWith("0") ? phone : `0${phone.trim()}`;

    setLoading(true);

    try {
      const normalizedRole =
        selectedRole &&
        ["PASSENGER", "DRIVER", "CORPORATE"].includes(
          selectedRole.toUpperCase(),
        )
          ? (selectedRole.toUpperCase() as "PASSENGER" | "DRIVER" | "CORPORATE")
          : "PASSENGER";

      const registerPayload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        phoneNumber: formattedPhone,
        password,
        confirmPassword,
        role: normalizedRole,
      };

      const response = await authApi.register(registerPayload);

      if (response.success) {
        Alert.alert("Success", response.message || "Registration successful!");

        router.push({
          pathname: "/email-verification",
          params: {
            email: email.trim().toLowerCase(),
            selectedRole: normalizedRole,
            password,
          },
        });
        return;
      }

      Alert.alert(
        "Registration Error",
        response.message || "Registration failed.",
      );
    } catch (error: any) {
      // Log the full error to the console for debugging
      console.error("[SignupForm] Registration request failed:", error);

      let errorMessage = error.response?.data?.message || error.message;
      if (error.response?.status === 409) {
        errorMessage =
          "An account with that email or phone number already exists. Please login instead.";
      }
      if (!errorMessage) {
        errorMessage =
          "Registration failed. Please check your network connection and try again.";
      }
      Alert.alert("Registration Error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ flex: 1 }}>
        <ScrollView
          style={styles.form}
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TextInputField
            label="First name"
            placeholder="First name"
            value={firstName}
            onChangeText={setFirstName}
          />

          <TextInputField
            label="Last name"
            placeholder="Last name"
            value={lastName}
            onChangeText={setLastName}
          />

          <TextInputField
            label="Email address"
            placeholder="Email address"
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={setEmail}
          />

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

          <TextInputField
            label="Password"
            placeholder="Password"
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

          <TextInputField
            label="Confirm password"
            placeholder="Confirm password"
            value={confirmPassword}
            secureTextEntry={!showPassword}
            onChangeText={setConfirmPassword}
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
        </ScrollView>

{/* delete for later */}
         <CustomButton
            text="Continue"
            onPress={() => router.push("/(driver-tabs)")}
            disabled={loading}
          />


        {/* Bottom Button Container */}
        <View style={styles.bottomContainer}>
          <CustomButton
            text={loading ? "Registering..." : "Sign Up"}
            onPress={handleSignUp}
            // disabled={loading}
          />
          <View style={styles.loginRow}>
            <Text style={styles.noAccountText}>Already have an account?</Text>
            <TouchableOpacity onPress={onLogin}>
              <Text style={styles.loginText}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  form: {
    flexGrow: 1,
    width: "100%",
  },
  formContent: {
    alignItems: "center",
    paddingBottom: 32,
  },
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
  eyeText: { color: "#111827", fontSize: 14 },
  bottomContainer: {
    backgroundColor: "white",
    paddingVertical: 10,
  },
  loginRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  noAccountText: {
    color: "#111827",
    marginRight: 6,
    fontSize: 16,
  },
  loginText: {
    color: "#34A853",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default SignupForm;
