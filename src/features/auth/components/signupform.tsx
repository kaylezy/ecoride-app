import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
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

type SignupFormProps = {
  onSignup: (phone: string) => void;
  onLogin: () => void;
};

const SignupForm = ({ onSignup, onLogin }: SignupFormProps) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View>
        <ScrollView
          style={styles.form}
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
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
            placeholder="801  234     5678"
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
        <View
          style={{
            marginTop: -100,
            backgroundColor: "white",
            paddingVertical: 10,
          }}
        >
          <CustomButton text="Sign Up" onPress={() => onSignup(phone)} />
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
  eyeText: { fontFamily: "medium", color: "#111827", fontSize: 14 },
  loginRow: {
    marginTop: 18,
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
  loginText: {
    fontFamily: "medium",
    color: "#34A853",
    fontSize: 16,
  },
});

export default SignupForm;
