import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VerificationFlow } from "../../features/auth";

export default function Verification() {
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string }>();
  const phone = params.phone ?? "+234 802 345 6789";

  return (
    <SafeAreaView style={styles.container}>
      <VerificationFlow
        phone={phone}
        onVerify={() => router.push("/verification-complete")}
        onResend={() => {
          // TODO: send another code request
        }}
        onBack={() => router.back()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
