import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { authApi } from "../../features/auth/api/apiClient";
import DriverDashboard from "../../features/dashboard/driver/DriverDashboard";
import PassengerDashboard from "../../features/dashboard/passenger/screens/PassengerDashboard";

type DashboardRole = "PASSENGER" | "DRIVER" | "UNASSIGNED" | null;

export default function TabsIndex() {
  const router = useRouter();
  const [role, setRole] = useState<DashboardRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRole = async () => {
      try {
        const userData = await AsyncStorage.getItem("userData");
        if (userData) {
          const parsed = JSON.parse(userData);
          setRole(parsed.role ?? "PASSENGER");
        } else {
          setRole("PASSENGER");
        }

        const meResponse = await authApi.getMe();
        if (meResponse.success && meResponse.data) {
          const roleFromApi = meResponse.data.role ?? "PASSENGER";
          setRole(roleFromApi);
          await AsyncStorage.setItem(
            "userData",
            JSON.stringify(meResponse.data),
          );
        }
      } catch (error: any) {
        if (error.response?.status === 401) {
          await AsyncStorage.removeItem("userToken");
          await AsyncStorage.removeItem("userData");
          router.replace("/login");
          return;
        }

        if (error.response?.status === 404) {
          console.warn(
            "[TabsIndex] current-user endpoint not available, using cached userData.",
          );
        } else {
          console.error("[TabsIndex] Failed to get current user:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    loadRole();
  }, [router]);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#34A853" />
      </SafeAreaView>
    );
  }

  return role === "DRIVER" ? <DriverDashboard /> : <PassengerDashboard />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
});
