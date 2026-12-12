
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type EmailVerificationFormProps = {
  onContinue: (code: string) => void | Promise<void>;
  onResend: () => void | Promise<void>;
  loading?: boolean;
  resending?: boolean;
  secondsRemaining: number;
};

type TextInputRef = {
  focus: () => void;
};

const EmailVerificationForm = ({
  onContinue,
  onResend,
  loading = false,
  resending = false,
  secondsRemaining,
}: EmailVerificationFormProps) => {
  const [code, setCode] = useState(["", "", "", ""]);
  const inputs = useRef<(TextInputRef | null)[]>([]);

  const handleChange = (value: string, index: number) => {
    const formatted = value.replace(/[^0-9]/g, "");
    const nextCode = [...code];
    if (formatted.length > 1) {
      formatted
        .slice(0, code.length - index)
        .split("")
        .forEach((digit, offset) => {
          nextCode[index + offset] = digit;
        });
      setCode(nextCode);
      inputs.current[
        Math.min(index + formatted.length, code.length - 1)
      ]?.focus();
      return;
    }

    nextCode[index] = formatted;
    setCode(nextCode);

    if (formatted && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const remaining = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remaining}`;
  };

  return (
    <View style={styles.form}>
      <View style={styles.codeSection}>
        <View style={styles.codeRow}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(value) => handleChange(value, index)}
              onKeyPress={({ nativeEvent }) => {
                if (
                  nativeEvent.key === "Backspace" &&
                  !code[index] &&
                  index > 0
                ) {
                  inputs.current[index - 1]?.focus();
                }
              }}
              keyboardType="number-pad"
              maxLength={index === 0 ? 4 : 1}
              style={[styles.codeInput, index === 0 && styles.firstCodeInput]}
              textAlign="center"
              placeholder=""
              placeholderTextColor="#D1D5DB"
              editable={!loading && !resending}
              autoFocus={index === 0}
              textContentType={index === 0 ? "oneTimeCode" : "none"}
            />
          ))}
        </View>
        <Text style={styles.countdown}>
          {secondsRemaining > 0
            ? `Code expires in ${formatCountdown(secondsRemaining)}`
            : "Code expired"}
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.verifyButton, loading && styles.disabledButton]}
          onPress={() => onContinue(code.join(""))}
          disabled={loading || resending}
          accessibilityRole="button"
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.verifyText}>Verify</Text>
          )}
        </TouchableOpacity>



{/* Delete for later */}
<TouchableOpacity
            style={[styles.verifyButton, loading && styles.disabledButton]}
            onPress={() =>
              router.push("/(auth)/(driver)/driver-verification")
            }
            accessibilityRole="button"
          >
            <Text >
              Preview Driver Verification
            </Text>
          </TouchableOpacity>

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn&apos;t receive code? </Text>
          <TouchableOpacity
            onPress={onResend}
            disabled={resending || loading}
            accessibilityRole="button"
          >
            <Text style={[styles.resendLink, resending && styles.disabledText]}>
              {resending ? "Sending..." : "Resend"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flex: 1,
    width: "100%",
    justifyContent: "space-between",
  },
  codeSection: { alignItems: "center", marginTop: 50 },
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 13,
  },
  codeInput: {
    flex: 1,
    maxWidth: 58,
    height: 52,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    borderColor: "#D8DDDA",
    borderWidth: 1,
    fontSize: 20,
    fontFamily: "semibold",
    color: "#111827",
  },
  firstCodeInput: { borderColor: "#34A853" },
  countdown: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#4B5563",
    marginTop: 11,
  },
  footer: { width: "100%", paddingBottom: 8 },
  verifyButton: {
    height: 50,
    borderRadius: 9,
    backgroundColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
  },
  disabledButton: { opacity: 0.65 },
  verifyText: { fontFamily: "bold", fontSize: 14, color: "#FFFFFF" },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  resendText: { fontFamily: "regular", color: "#111827", fontSize: 14 },
  resendLink: { fontFamily: "medium", color: "#34A853", fontSize: 14 },
  disabledText: { opacity: 0.65 },
});

export default EmailVerificationForm;
