import { useEffect } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface VerificationCodeSentModalProps {
  visible: boolean;
  email: string;
  onClose: () => void;
}

export default function VerificationCodeSentModal({
  visible,
  email,
  onClose,
}: VerificationCodeSentModalProps) {
  useEffect(() => {
    if (!visible) return undefined;
    const timeout = setTimeout(onClose, 10_000);
    return () => clearTimeout(timeout);
  }, [onClose, visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Verification code sent</Text>
          <Text style={styles.message}>
            A code has been sent to your email{"\n"}
            <Text style={styles.email}>{email}</Text>
            {"\n"}Please check your inbox and enter the code.
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={onClose}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 340,
    padding: 22,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  title: {
    fontFamily: "semibold",
    fontSize: 17,
    color: "#111827",
    textAlign: "center",
  },
  message: {
    fontFamily: "regular",
    fontSize: 13,
    lineHeight: 20,
    color: "#4B5563",
    textAlign: "center",
    marginTop: 10,
  },
  email: { fontFamily: "semibold", color: "#111827" },
  button: {
    alignSelf: "stretch",
    height: 44,
    borderRadius: 9,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },
  buttonText: { fontFamily: "medium", fontSize: 13, color: "#FFFFFF" },
});
