import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ForgotPasswordForm from "../components/forgotpasswordform";

const ForgotPasswordFlow = () => {
  const router = useRouter();
  const { authRole } = useLocalSearchParams<{ authRole?: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          Enter your email address linked to your Ecoride account.
        </Text>

        <ForgotPasswordForm
          onSend={(email) => {
            // TODO: Send password reset email
            console.log("Send reset to:", email);
            router.push(
              `/email-verification?email=${encodeURIComponent(email)}`,
            );
          }}
          onBackToLogin={() =>
            router.push(
              authRole === "DRIVER" ? "/driver-auth/login" : "/login",
            )
          }
        />
      </View>
    </View>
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
    // marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#c7c6c6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  backIcon: {
    fontSize: 36,
    color: "#111827",
  },
  content: {
    flex: 1,
    marginTop: 40,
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
});

export default ForgotPasswordFlow;
