import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getUpcomingRides,
  loadCreatedUpcomingRides,
} from "../data/upcomingRides";
import {
  EMPTY_DRIVER_DASHBOARD_ACTIVITY,
  loadDriverDashboardActivity,
} from "../data/driverDashboardActivity";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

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

export default function DriverDashboard() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("there");
  const [greeting, setGreeting] = useState(getGreeting());
  const [activity, setActivity] = useState(
    EMPTY_DRIVER_DASHBOARD_ACTIVITY,
  );
  const [upcomingRides, setUpcomingRides] =
    useState<UpcomingRideItem[]>(getUpcomingRides);

  const loadDashboard = useCallback(async () => {
    setGreeting(getGreeting());
    try {
      const savedUser = await AsyncStorage.getItem("userData");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setDisplayName(getDisplayName(parsedUser));
      }

      setActivity(await loadDriverDashboardActivity());
    } catch (error) {
      console.error("[DriverDashboard] Failed to load dashboard:", error);
      setActivity(EMPTY_DRIVER_DASHBOARD_ACTIVITY);
    }

    try {
      await loadCreatedUpcomingRides();
      setUpcomingRides(getUpcomingRides());
    } catch (error) {
      console.error("[DriverDashboard] Failed to load created rides:", error);
      setUpcomingRides(getUpcomingRides());
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard]),
  );

  const formatEarnings = (amount: number) =>
    `₦${amount.toLocaleString("en-NG")}`;
  const dashboardUpcomingRides = upcomingRides.filter(
    (ride) => ride.status === "Upcoming",
  );
  const activeRide =
    (activity.activeRideId
      ? upcomingRides.find((ride) => ride.id === activity.activeRideId)
      : undefined) ??
    upcomingRides.find((ride) => ride.id === "1") ??
    upcomingRides[0];
  const activeRideEarning = activeRide
    ? `₦${(
        Number(activeRide.fareFee.replace(/[^\d]/g, "")) * activeRide.seats
      ).toLocaleString("en-NG")}`
    : "₦4,800";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{displayName} 👋</Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={20} color="#34A853" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.overviewCard}>
          <Text style={styles.overviewTitle}>Today&apos;s Overview</Text>
          <Text style={styles.overviewValue}>
            {formatEarnings(activity.earnings)}
          </Text>
          <Text style={styles.overviewLabel}>Earnings</Text>
        </View>

        <View style={styles.quickSection}>
          <Text style={styles.sectionTitle}>Quick Action</Text>
          <View style={styles.quickActionRow}>
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => router.push("/(driver-tabs)/create" as any)}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="add" size={25} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Create Ride</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => router.push("/(driver-tabs)/ride" as any)}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="people" size={25} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Ride details</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => router.push("/earnings" as any)}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="wallet" size={25} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Wallet</Text>
            </TouchableOpacity>
          </View>
        </View>

        {activity.active ? (
          <>
            <View style={styles.incomingCard}>
              <View style={styles.incomingIcon}>
                <Ionicons name="person" size={20} color="#34A853" />
              </View>
              <View style={styles.incomingDetails}>
                <View style={styles.incomingNameRow}>
                  <Text style={styles.incomingName}>Victoria Island</Text>
                  <View style={styles.pendingDot} />
                </View>
                <Text style={styles.incomingMeta}>Lekki Lagos</Text>
                <Text style={styles.incomingRoute}>Lekki Phase 1</Text>
              </View>
              <View style={styles.incomingRight}>
                <Text style={styles.incomingTime}>3 mins ago</Text>
                <Text style={styles.incomingFare}>₦4,800</Text>
                <TouchableOpacity
                  style={styles.moreButton}
                  onPress={() =>
                    router.push({
                      pathname: "/ride-request" as any,
                      params: { id: "vic" },
                    })
                  }
                >
                  <Text style={styles.moreButtonText}>More Ride</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Active Ride</Text>
              <View style={styles.activeRideCard}>
                <View style={styles.activeRideRoute}>
                  <View style={styles.routeIndicator}>
                    <View style={styles.redDot} />
                    <View style={styles.routeLine} />
                    <View style={styles.greenDot} />
                  </View>
                  <View style={styles.routeText}>
                    <View>
                      <Text style={styles.routeTitle}>
                        {activeRide?.fromArea ?? "Lekki Phase 1"}
                      </Text>
                      <Text style={styles.routeCity}>
                        {activeRide?.fromCity ?? "Lagos"}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.routeTitle}>
                        {activeRide?.toArea ?? "Victoria Island"}
                      </Text>
                      <Text style={styles.routeCity}>
                        {activeRide?.toCity ?? "Lagos"}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.rideMeta}>
                    <View>
                      <Text style={styles.metaLabel}>Departure</Text>
                      <Text style={styles.metaValue}>
                        {activeRide?.departureTime ?? "07:30 AM"}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.metaLabel}>Passenger</Text>
                      <Text style={styles.metaValue}>
                        {activeRide
                          ? `${activeRide.passengersBooked}/${activeRide.seats}`
                          : "3/4"}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.metaLabel}>Est. earning</Text>
                      <Text style={styles.metaValueBold}>
                        {activeRideEarning}
                      </Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.viewRideButton}
                  onPress={() =>
                    router.push({
                      pathname: "/ride-in-progress",
                      params: { rideId: activeRide?.id ?? "1" },
                    })
                  }
                >
                  <Text style={styles.viewRideText}>View Ride</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Upcoming ride</Text>
                <TouchableOpacity
                  onPress={() => router.push("/(driver-tabs)/ride" as any)}
                >
                  <Text style={styles.seeAll}>See all &gt;</Text>
                </TouchableOpacity>
              </View>
              {dashboardUpcomingRides.map((ride) => (
                <TouchableOpacity
                  key={ride.id}
                  style={styles.upcomingCard}
                  onPress={() =>
                    router.push({
                      pathname: "/(driver-tabs)/ride",
                      params: { rideId: ride.id },
                    } as any)
                  }
                >
                  <View style={styles.upcomingDetails}>
                    <Text style={styles.upcomingRoute} numberOfLines={1}>
                      {ride.fromArea} → {ride.toArea}
                    </Text>
                    <Text style={styles.upcomingMeta} numberOfLines={1}>
                      {ride.departureDate} • {ride.departureTime}
                    </Text>
                  </View>
                  <View style={styles.upcomingBadge}>
                    <Text style={styles.upcomingBadgeText}>{ride.status}</Text>
                  </View>
                </TouchableOpacity>
              ))}
              {dashboardUpcomingRides.length === 0 && (
                <Text style={styles.emptyUpcomingText}>
                  No upcoming rides scheduled.
                </Text>
              )}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Request</Text>
              <TouchableOpacity
                style={styles.recentCard}
                onPress={() =>
                  router.push({
                    pathname: "/ride-request" as any,
                    params: { id: "adetola" },
                  })
                }
              >
                <View style={styles.recentAvatar}>
                  <Ionicons name="person" size={22} color="#34A853" />
                </View>
                <View style={styles.recentDetails}>
                  <View style={styles.recentNameRow}>
                    <Text style={styles.recentName}>Adetola S.</Text>
                    <Ionicons name="star" size={11} color="#F59E0B" />
                    <Text style={styles.recentRating}>4.8</Text>
                  </View>
                  <Text style={styles.recentMeta}>Lekki Lagos</Text>
                </View>
                <View style={styles.recentRight}>
                  <View style={styles.acceptedBadge}>
                    <Text style={styles.acceptedText}>Accepted</Text>
                  </View>
                  <Text style={styles.recentFare}>₦ 1,200</Text>
                </View>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.emptyStateCard}>
            <View style={styles.emptyIllustration}>
              <View style={styles.emptyCarCircle}>
                <Ionicons name="car" size={34} color="#34A853" />
              </View>
            </View>
            <Text style={styles.emptyTitle}>No active ride yet</Text>
            <Text style={styles.emptyText}>Create a ride to get started</Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push("/(driver-tabs)/create" as any)}
            >
              <Text style={styles.emptyButtonText}>Create Ride</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="car" size={24} color="#34A853" />
            </View>
            <View>
              <Text style={styles.statLabel}>Total Ride</Text>
              <Text style={styles.statValue}>
                {activity.active ? activity.totalRides : "—"}
              </Text>
            </View>
          </View>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="car" size={24} color="#34A853" />
            </View>
            <View>
              <Text style={styles.statLabel}>Completed Ride</Text>
              <Text style={styles.statValue}>
                {activity.active ? activity.completedRides : "—"}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5fef5" },
  container: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 28 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  greeting: { fontFamily: "bold", fontSize: 14, color: "#6B7280" },
  name: { fontFamily: "bold", fontSize: 20, color: "#111827", marginTop: 1 },
  notificationButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    position: "absolute",
    right: 8,
    top: 7,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#34A853",
  },
  overviewCard: {
    // height: 120,
    borderRadius: 14,
    backgroundColor: "#34A853",
    // padding: 28,
    paddingHorizontal: 16,
    paddingVertical: 26,
    marginBottom: 18,
  },
  overviewTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  overviewValue: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#FFFFFF",
    marginTop: 16,
  },
  overviewLabel: {
    fontFamily: "regular",
    fontSize: 16,
    marginTop: 16,
    marginBottom: -12,
    color: "#E4F5E7",
  },
  quickSection: { marginBottom: 16 },
  section: { marginBottom: 16 },
  sectionTitle: {
    fontFamily: "bold",
    fontSize: 16,
    color: "#111827",
    marginBottom: 9,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  seeAll: { fontFamily: "semibold", fontSize: 11, color: "#34A853" },
  quickActionRow: {
    flexDirection: "row",
    gap: 8,
  },
  quickActionCard: {
    flex: 1,
    height: 88,
    backgroundColor: "#FFF",
    borderColor: "#E5E7EB",
    borderWidth: 1,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  quickActionIcon: {
    width: 42,
    height: 42,
    borderRadius: 100,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 7,
  },
  quickActionText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#374151",
  },
  emptyStateCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderColor: "#E5E7EB",
    borderWidth: 1,
    alignItems: "center",
    marginBottom: 16,
    paddingVertical: 20,
  },
  emptyIllustration: {
    width: 78,
    height: 78,
    marginTop: 24,
    borderRadius: 39,
    backgroundColor: "#F1F9F3",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E7F4EA",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontFamily: "bold",
    fontSize: 16,
    color: "#2b8142",
    marginTop: 8,
  },
  emptyText: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#a0a3a9",
    marginTop: 3,
  },
  emptyButton: {
    backgroundColor: "#ddf9e3",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 10,
  },
  emptyButtonText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#34A853",
  },
  statsRow: { flexDirection: "row", gap: 8 },
  statCard: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderColor: "#11182727",
    borderWidth: 1,
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EAF6ED",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  statLabel: { fontFamily: "bold", fontSize: 12, color: "#111827" },
  statValue: { fontFamily: "bold", fontSize: 14, color: "#111827" },
  incomingCard: {
    minHeight: 78,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    marginBottom: 16,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: "row",
  },
  incomingIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EAF6ED",
    alignItems: "center",
    justifyContent: "center",
  },
  incomingDetails: { flex: 1, marginLeft: 8 },
  incomingNameRow: { flexDirection: "row", alignItems: "center" },
  incomingName: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  pendingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#EA4335",
    marginLeft: 5,
  },
  incomingMeta: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  incomingRoute: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#374151",
    marginTop: 5,
  },
  incomingRight: { alignItems: "flex-end" },
  incomingTime: { fontFamily: "regular", fontSize: 12, color: "#EA4335" },
  incomingFare: {
    fontFamily: "bold",
    fontSize: 14,
    color: "#111827",
    marginTop: 5,
  },
  moreButton: {
    backgroundColor: "#34A853",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginTop: 8,
  },
  moreButtonText: { fontFamily: "semibold", fontSize: 12, color: "#FFFFFF" },
  activeRideCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 10,
  },
  activeRideRoute: { flexDirection: "row", minHeight: 82 },
  routeIndicator: { width: 12, alignItems: "center", paddingTop: 5 },
  redDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#EA4335" },
  routeLine: {
    width: 1,
    height: 38,
    backgroundColor: "#D1D5DB",
    marginVertical: 3,
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#34A853",
  },
  routeText: { flex: 1, justifyContent: "space-between", paddingBottom: 7 },
  routeTitle: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  routeCity: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  rideMeta: { alignItems: "flex-end", justifyContent: "space-between" },
  metaLabel: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "right",
  },
  metaValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#374151",
    textAlign: "right",
  },
  metaValueBold: {
    fontFamily: "bold",
    fontSize: 14,
    color: "#111827",
    textAlign: "right",
  },
  viewRideButton: {
    height: 36,
    borderRadius: 8,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  viewRideText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  upcomingCard: {
    minHeight: 54,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 7,
  },
  upcomingDetails: { flex: 1, marginRight: 8 },
  upcomingRoute: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  upcomingMeta: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 4,
  },
  emptyUpcomingText: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#9CA3AF",
    paddingVertical: 10,
  },
  upcomingBadge: {
    backgroundColor: "#E7F4EA",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  upcomingBadgeText: { fontFamily: "semibold", fontSize: 14, color: "#34A853" },
  recentCard: {
    height: 62,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  recentAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F2C89A",
    alignItems: "center",
    justifyContent: "center",
  },
  recentDetails: { flex: 1, marginLeft: 8 },
  recentNameRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  recentName: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  recentRating: { fontFamily: "regular", fontSize: 14, color: "#374151" },
  recentMeta: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 3,
  },
  recentRight: { alignItems: "flex-end" },
  acceptedBadge: {
    backgroundColor: "#E7F4EA",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  acceptedText: { fontFamily: "semibold", fontSize: 14, color: "#34A853" },
  recentFare: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#111827",
    marginTop: 5,
  },
});
