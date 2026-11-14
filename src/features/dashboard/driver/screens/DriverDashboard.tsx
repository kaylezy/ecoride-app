import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("userData");
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          setDisplayName(getDisplayName(parsedUser));
        }
      } catch (error) {
        console.error("[DriverDashboard] Failed to read userData:", error);
      }
    };

    loadProfile();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header with Greeting & Notification Bell */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{displayName} 👋</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={22} color="#34A853" />
          </TouchableOpacity>
        </View>

        {/* Today's Overview Card */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewCardTitle}>Today's Overview</Text>
          <View style={styles.overviewStatsRow}>
            <View style={styles.overviewStatItem}>
              <Text style={styles.overviewValue}>₦0</Text>
              <Text style={styles.overviewLabel}>Earnings</Text>
            </View>
            <View style={styles.overviewDivider} />
            <View style={styles.overviewStatItem}>
              <Text style={styles.overviewValue}>1</Text>
              <Text style={styles.overviewLabel}>Trips</Text>
            </View>
            <View style={styles.overviewDivider} />
            <View style={styles.overviewStatItem}>
              <Text style={styles.overviewValue}>1</Text>
              <Text style={styles.overviewLabel}>Seats Left</Text>
            </View>
          </View>
        </View>

        {/* Quick Action Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeaderTitle}>Quick Action</Text>
          <View style={styles.quickActionRow}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => router.push("/(driver-tabs)/create" as any)}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="add" size={20} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Create Ride</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton}>
              <View style={styles.quickActionIconBox}>
                <Ionicons name="calendar-outline" size={20} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Schedule Ride</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton}>
              <View style={styles.quickActionIconBox}>
                <Ionicons name="people-outline" size={20} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>My Passengers</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => router.push("/(driver-tabs)/earning" as any)}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="wallet-outline" size={20} color="#34A853" />
              </View>
              <Text style={styles.quickActionText}>Wallet</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Active Ride Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeaderTitle}>Active Ride</Text>
          <View style={styles.activeRideCard}>
            <View style={styles.activeRideRouteRow}>
              <View style={styles.routeIndicatorColumn}>
                <View style={styles.originDot} />
                <View style={styles.routeLine} />
                <View style={styles.destinationDot} />
              </View>
              <View style={styles.routeTextColumn}>
                <View style={styles.routeStop}>
                  <Text style={styles.stopName}>Lekki Phase 1</Text>
                  <Text style={styles.stopSub}>Lagos</Text>
                </View>
                <View style={styles.routeStop}>
                  <Text style={styles.stopName}>Victoria Island</Text>
                  <Text style={styles.stopSub}>Lagos</Text>
                </View>
              </View>
              <View style={styles.routeMetaColumn}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Departure</Text>
                  <Text style={styles.metaVal}>07:30 AM</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Passenger</Text>
                  <Text style={styles.metaVal}>3/4</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Est Earning</Text>
                  <Text style={styles.metaValBold}>₦ 4,800</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={styles.viewRideButton}>
              <Text style={styles.viewRideButtonText}>View Ride</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming Trips Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeaderTitle}>Up coming ride</Text>
            <TouchableOpacity
              onPress={() => router.push("/(driver-tabs)/ride" as any)}
            >
              <Text style={styles.seeAllText}>See all &gt;</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.tripCard}
            onPress={() => router.push("/(driver-tabs)/ride" as any)}
            activeOpacity={0.85}
          >
            <View style={styles.tripDetails}>
              <Text style={styles.tripRoute}>Lekki Phase 1 → V.I, Lagos</Text>
              <Text style={styles.tripSub}>10:30 AM  •  2 Passenger</Text>
            </View>
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingBadgeText}>Upcoming</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tripCard}
            onPress={() => router.push("/(driver-tabs)/ride" as any)}
            activeOpacity={0.85}
          >
            <View style={styles.tripDetails}>
              <Text style={styles.tripRoute}>Lekki Phase 1 → V.I, Lagos</Text>
              <Text style={styles.tripSub}>10:30 AM  •  2 Passenger</Text>
            </View>
            <View style={styles.upcomingBadge}>
              <Text style={styles.upcomingBadgeText}>Upcoming</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  container: { padding: 20, paddingBottom: 40 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  greeting: { fontSize: 15, color: "#4B5563" },
  name: { fontSize: 26, color: "#111827", fontWeight: "700" },
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  overviewCard: {
    backgroundColor: "#34A853",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  overviewCardTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 16,
  },
  overviewStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  overviewStatItem: {
    flex: 1,
    alignItems: "center",
  },
  overviewValue: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  overviewLabel: {
    color: "#D9F8D9",
    fontSize: 13,
    fontWeight: "500",
  },
  overviewDivider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#34A853",
  },
  quickActionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  quickActionIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  activeRideCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  activeRideRouteRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  routeIndicatorColumn: {
    width: 16,
    alignItems: "center",
    marginRight: 10,
    paddingTop: 4,
  },
  originDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EA4335",
  },
  routeLine: {
    width: 2,
    height: 28,
    backgroundColor: "#E5E7EB",
    marginVertical: 2,
  },
  destinationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#34A853",
  },
  routeTextColumn: {
    flex: 1,
    justifyContent: "space-between",
  },
  routeStop: {
    marginBottom: 8,
  },
  stopName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  stopSub: {
    fontSize: 12,
    color: "#6B7280",
  },
  routeMetaColumn: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  metaItem: {
    alignItems: "flex-end",
    marginBottom: 4,
  },
  metaLabel: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  metaVal: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
  metaValBold: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  viewRideButton: {
    backgroundColor: "#34A853",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  viewRideButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  tripCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  tripDetails: {
    flex: 1,
  },
  tripRoute: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  tripSub: {
    fontSize: 13,
    color: "#6B7280",
  },
  upcomingBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  upcomingBadgeText: {
    color: "#34A853",
    fontSize: 12,
    fontWeight: "600",
  },
});