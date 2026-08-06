  import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CustomButton from "../../../components/button";
import TextInputField from "../../../components/textinput";

type ForgotPasswordFormProps = {
  onSend: (email: string) => void;
  onBackToLogin: () => void;
};

const ForgotPasswordForm = ({
  onSend,
  onBackToLogin,
}: ForgotPasswordFormProps) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);

  const handleSend = () => {
    if (!email.trim()) {
      setEmailError(true);
      return;
    }
    // For now, navigate to email verification even without validation
    onSend(email);
  };

  const handleChangeEmail = (value: string) => {
    setEmail(value);
    if (emailError) {
      setEmailError(false);
    }
  };

  return (
    <View style={styles.form}>
      <View style={styles.inputWrapper}>
        <TextInputField
          label="Email address"
          placeholder="Enter your email address"
          value={email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={handleChangeEmail}
          inputRowStyle={
            emailError
              ? { borderColor: "#EF4444", borderWidth: 1.5 }
              : undefined
          }
        />
        {emailError && (
          <Text style={styles.errorText}>
            This email address does not exist in our database
          </Text>
        )}
      </View>

      <CustomButton text="Send" onPress={handleSend} />

      <View style={styles.backToLoginRow}>
        <Text style={styles.backToLoginText}>Remember your password?</Text>
        <TouchableOpacity onPress={onBackToLogin}>
          <Text style={styles.backToLoginLink}>Log in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    width: "100%",
    alignItems: "center",
    gap: 100,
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
  },
  backToLoginRow: {
    marginTop: -80,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  backToLoginText: {
    fontFamily: "regular",
    color: "#111827",
    marginRight: 6,
    fontSize: 16,
  },
  backToLoginLink: {
    fontFamily: "medium",
    color: "#34A853",
    fontSize: 16,
  },
});

export default ForgotPasswordForm;
