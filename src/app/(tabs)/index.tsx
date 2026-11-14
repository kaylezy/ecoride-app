import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getDashboardHref } from "../../lib/roleRouting";

/**
 * Legacy shared tabs entry — redirects to role-specific tab groups.
 */
export default function LegacyTabsRedirect() {
  const router = useRouter();

  useEffect(() => {
    const redirect = async () => {
      try {
        const userData = await AsyncStorage.getItem("userData");
        const role = userData ? JSON.parse(userData)?.role : null;
        router.replace(getDashboardHref(role));
      } catch {
        router.replace(getDashboardHref("PASSENGER"));
      }
    };

    redirect();
  }, [router]);

  return (
    <SafeAreaView style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#34A853" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
});
