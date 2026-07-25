import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CustomButton from "../../../components/button";

type VerificationFlowProps = {
  phone: string;
  onVerify: () => void;
  onResend: () => void;
  onBack: () => void;
};

const VerificationFlow = ({
  phone,
  onVerify,
  onResend,
  onBack,
}: VerificationFlowProps) => {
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

  const phoneText = phone ?? "+2348023456789";

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Verify your Number</Text>
      <Text style={styles.subtitle}>
        Enter the 4 digit verification code that was sent {"\n"} to you{" "}
        {phoneText}
      </Text>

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
          />
        ))}
      </View>

      <View style={styles.buttonRow}>
        <CustomButton text="Verify" onPress={onVerify} />
      </View>

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn’t receive code? </Text>
        <TouchableOpacity onPress={onResend}>
          <Text style={styles.resendLink}>Resend</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 24,
    color: "#111827",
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
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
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
    marginTop: 64,
    marginBottom: 24,
  },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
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

export default VerificationFlow;
