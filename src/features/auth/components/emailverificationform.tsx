import { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CustomButton from "../../../components/button";

type EmailVerificationFormProps = {
  email: string;
  onContinue: (code: string) => void;
  onResend: () => void;
  loading?: boolean;
};

const EmailVerificationForm = ({
  email,
  onContinue,
  onResend,
  loading = false,
}: EmailVerificationFormProps) => {
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleChange = (value: string, index: number) => {
    const formatted = value.replace(/[^0-9]/g, "");
    const nextCode = [...code];
    nextCode[index] = formatted.slice(-1);
    setCode(nextCode);

    if (formatted && index < inputs.length - 1) {
      inputs[index + 1].current?.focus();
    }
  };

  return (
    <View style={styles.form}>
      <View style={styles.codeRow}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputs[index]}
            value={digit}
            onChangeText={(value) => handleChange(value, index)}
            keyboardType="number-pad"
            maxLength={1}
            style={styles.codeInput}
            textAlign="center"
            placeholder="0"
            placeholderTextColor="#D1D5DB"
            editable={!loading}
          />
        ))}
      </View>

      <View style={styles.buttonRow}>
        <CustomButton
          text={loading ? "Verifying..." : "Continue"}
          onPress={() => onContinue(code.join(""))}
          disabled={loading}
        />
      </View>

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn't receive the code? </Text>
        <TouchableOpacity onPress={onResend}>
          <Text style={styles.resendLink}>Resend</Text>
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
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
    width: "100%",
  },
  codeInput: {
    width: 70,
    height: 70,
    borderRadius: 18,
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    fontSize: 24,
    fontFamily: "semibold",
    color: "#111827",
  },
  buttonRow: {
    width: "100%",
    marginBottom: 24,
  },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -90,
  },
  resendText: {
    fontFamily: "regular",
    color: "#6B7280",
    fontSize: 16,
  },
  resendLink: {
    fontFamily: "medium",
    color: "#34A853",
    fontSize: 16,
  },
});

export default EmailVerificationForm;
