import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CustomButton from "../../../components/button";
import TextInputField from "../../../components/textinput";

type NewPasswordFormProps = {
  onContinue: (password: string) => void;
};

const NewPasswordForm = ({ onContinue }: NewPasswordFormProps) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const handleChangeNewPassword = (value: string) => {
    setNewPassword(value);
    if (passwordError) setPasswordError("");
    if (confirmError) setConfirmError("");
  };

  const handleChangeConfirmPassword = (value: string) => {
    setConfirmPassword(value);
    if (confirmError) setConfirmError("");
  };

  const validatePassword = (password: string): boolean => {
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasLetter && hasNumber && hasSpecial;
  };

  const handleContinue = () => {
    // Clear previous errors
    setPasswordError("");
    setConfirmError("");

    // Check if empty
    if (!newPassword.trim()) {
      setPasswordError("Password is required");
      return;
    }

    // Validate password strength
    if (!validatePassword(newPassword)) {
      setPasswordError(
        "Must contain at least, one number, alphabet and special character",
      );
      return;
    }

    // Check if confirm is empty
    if (!confirmPassword.trim()) {
      setConfirmError("Please confirm your password");
      return;
    }

    // Check if passwords match
    if (newPassword !== confirmPassword) {
      setConfirmError("Passwords do not match");
      return;
    }

    // All validations passed
    onContinue(newPassword);
  };

  return (
    <View style={styles.form}>
      <View style={styles.inputWrapper}>
        <TextInputField
          label="New password"
          placeholder="Enter new password"
          value={newPassword}
          secureTextEntry={!showPassword}
          onChangeText={handleChangeNewPassword}
          inputRowStyle={
            passwordError
              ? { borderColor: "#EF4444", borderWidth: 1.5 }
              : undefined
          }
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
        {passwordError ? (
          <Text style={styles.errorText}>{passwordError}</Text>
        ) : null}
      </View>

      <View style={styles.inputWrapper}>
        <TextInputField
          label="Reconfirm password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          secureTextEntry={!showPassword}
          onChangeText={handleChangeConfirmPassword}
          inputRowStyle={
            confirmError
              ? { borderColor: "#EF4444", borderWidth: 1.5 }
              : undefined
          }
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
        {confirmError ? (
          <Text style={styles.errorText}>{confirmError}</Text>
        ) : null}
      </View>

      <CustomButton style={styles.custombutton} text="Continue" onPress={handleContinue} />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    width: "100%",
    alignItems: "center",
  },
  inputWrapper: {
    width: "100%",
  },
  errorText: {
    fontFamily: "regular",
    fontSize: 13,
    color: "#EF4444",
    marginTop: -8,
    marginLeft: 16,
    marginBottom: 8,
  },
  eyeText: { fontFamily: "medium", color: "#111827", fontSize: 14 },
  custombutton: {
    marginTop: 60,
  },
});

export default NewPasswordForm;
