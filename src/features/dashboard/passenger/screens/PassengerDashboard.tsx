import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { dashboardApi } from "../../api/dashboardApi";
import { PassengerDashboardData } from "../../types/dashboardTypes";
import { router } from "expo-router";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const getDisplayName = (user: any) => {
  if (!user) return "there";
  if (user.firstName) return user.firstName;
  if (user.name) return user.name.split(" ")[0];
  if (user.email) return user.email.split("@")[0];
  return "there";
};

export default function PassengerDashboard() {
  const [displayName, setDisplayName] = useState("there");
  const [greeting, setGreeting] = useState(getGreeting());
  const [dashboardData, setDashboardData] =
    useState<PassengerDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("userData");
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          setDisplayName(getDisplayName(parsedUser));
        }
      } catch (error) {
        console.error("[PassengerDashboard] Failed to read userData:", error);
      }
    };

    const loadDashboard = async () => {
      try {
        const response = await dashboardApi.getPassengerDashboard();
        if (response.success && response.data) {
          setDashboardData(response.data);
        }
      } catch (error: any) {
        console.warn(
          "[PassengerDashboard] Failed to load dashboard data:",
          error,
        );
        setError(
          error.response?.data?.message ||
            error.message ||
            "Unable to load dashboard data.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#34A853" />
        </View>
      </SafeAreaView>
    );
  }

  const activeRide = dashboardData?.activeRide;
  const upcomingRide = dashboardData?.upcomingTrips?.[0];
  const recommendedRide = dashboardData?.recommended?.[0];
  const stats = dashboardData?.stats || {
    rides: 12,
    walletBalance: "₦32,400",
    seatAvailability: "3 seats",
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{displayName} 👋</Text>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>

          <View>
            <TouchableOpacity>
              <Image
                source={require("../../../../../assets/images/notification.png")}
                style={{
                  width: 32,
                  height: 32,
                  resizeMode: "contain",
                  marginRight: 8,
                  borderWidth: 1,
                  borderColor: "#34A853",
                  borderRadius: 8,
                  padding: 2,
                  marginTop: 6,
                }}
              />
            </TouchableOpacity>


            
          </View>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            {dashboardData?.heroTitle ?? "Find a Ride"}
          </Text>
          <Text style={styles.heroSubtitle}>
            {dashboardData?.heroSubtitle ?? "Share a ride and save more"}
          </Text>
          <TouchableOpacity style={styles.searchBox}>
            <TextInput style={styles.searchText}>
              {dashboardData?.searchPlaceholder ?? "Where are you going"}
            </TextInput>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Quick Action</Text>
        <View style={styles.quickActionRow}>
          <TouchableOpacity
            onPress={() => router.push("/(passenger-tabs)/ride" as any)}
            style={styles.quickActionCard}
          >
            <Image
              source={require("../../../../../assets/images/dashboard-people.png")}
              style={{
                width: 32,
                height: 32,
                resizeMode: "contain",
                marginRight: 8,
                padding: 2,
                marginTop: 6,
              }}
            />
            <Text style={styles.quickActionTitle}>Join Ride</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Image
              source={require("../../../../../assets/images/dashboard-car.png")}
              style={{
                width: 32,
                height: 32,
                resizeMode: "contain",
                marginRight: 8,
                padding: 2,
                marginTop: 6,
              }}
            />
            <Text style={styles.quickActionTitle}>My Rider</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Image
              source={require("../../../../../assets/images/wallet.png")}
              style={{
                width: 32,
                height: 32,
                resizeMode: "contain",
                marginRight: 8,
                padding: 2,
                marginTop: 6,
              }}
            />
            <Text style={styles.quickActionTitle}>Wallet</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.upcomingRow}>
          <Text style={styles.sectionTitle}>Upcoming ride</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <View style={styles.rideCard}>
          <Text style={styles.rideDate}>
            {activeRide?.startTime ?? activeRide?.time ?? "Today, 8:00 am"}
          </Text>
          <Text style={styles.rideRoute}>
            {activeRide?.route ?? "Lekki Phase 1 → V.I, Lagos"}
          </Text>
          <View style={styles.rideFooter}>
            <View style={styles.avatarGroup}>
              <Image
                source={require("../../../../../assets/images/passenger.png")}
                style={styles.avatar}
              />
              <Image
                source={require("../../../../../assets/images/passenger.png")}
                style={[styles.avatar, styles.avatarOverlap]}
              />
              <View style={[styles.avatar, styles.avatarCount]}>
                <Text style={styles.avatarCountText}>
                  +{activeRide?.ridersCount ?? 2}
                </Text>
              </View>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {activeRide?.status ?? "Confirmed"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.recommendedHeader}>
          <Text style={styles.sectionTitle}>Recommended for you</Text>
          <Text style={styles.seatInfo}>
            {dashboardData?.stats?.seatAvailability ?? "3 seats"}
          </Text>
        </View>

        <View style={styles.recommendedCard}>
          <Text style={styles.rideRoute}>
            {recommendedRide?.route ?? "Ikeja → Yaba"}
          </Text>
          <Text style={styles.recommendedSubtitle}>
            {recommendedRide?.subtitle ?? "Today, 8:00 am"}
          </Text>
          <Text style={styles.price}>{recommendedRide?.price ?? "₦1,200"}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  container: { flex: 1, padding: 24 },
  greeting: { fontFamily: "regular", fontSize: 16, color: "#374151" },
  name: {
    fontFamily: "bold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 24,
  },
  heroCard: {
    backgroundColor: "#34A853",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  heroTitle: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#D9F8D9",
    marginBottom: 16,
  },
  searchBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  searchText: { color: "#6B7280", fontFamily: "medium", fontSize: 14 },
  errorText: {
    color: "#B91C1C",
    fontFamily: "medium",
    marginBottom: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  sectionTitle: { fontFamily: "medium", fontSize: 18, color: "#111827" },
  quickActionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dddedf",
    padding: 20,
    alignItems: "center",
    marginRight: 12,
  },
  quickActionTitle: { fontFamily: "medium", color: "#111827", fontSize: 14 },
  upcomingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
  },
  seeAll: { fontFamily: "medium", fontSize: 14, color: "#34A853" },
  rideCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  rideDate: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#34A853",
    marginBottom: 8,
  },
  rideRoute: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
    marginBottom: 16,
  },
  rideFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatarGroup: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  avatarOverlap: { marginLeft: -12 },
  avatarCount: {
    marginLeft: -12,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarCountText: { color: "#FFFFFF", fontFamily: "bold", fontSize: 12 },
  statusBadge: {
    backgroundColor: "#DCFCE7",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  statusText: { color: "#34A853", fontFamily: "bold", fontSize: 12 },
  recommendedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 28,
  },
  seatInfo: { fontFamily: "medium", fontSize: 14, color: "#6B7280" },
  recommendedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  recommendedSubtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 6,
  },
  price: { fontFamily: "bold", fontSize: 22, color: "#111827", marginTop: 12 },
});
