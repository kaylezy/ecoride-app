import { Ionicons } from "@expo/vector-icons";
import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RideBookingCard } from "../components/ride-booking-card";
import {
  getRideRequests,
  updateRideRequestStatus,
} from "../data/rideBookings";
import { RideRequest, RideRequestStatus } from "../types/rideRequestTypes";

const STATUSES: RideRequestStatus[] = ["pending", "confirmed", "declined"];

export default function RideRequestsScreen() {
  const router = useRouter();
  const { rideId, status } = useLocalSearchParams<{
    rideId?: string | string[];
    status?: string | string[];
  }>();
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const requestedStatus = Array.isArray(status) ? status[0] : status;
  const [activeTab, setActiveTab] = useState<RideRequestStatus>("pending");
  const [requests, setRequests] = useState(getRideRequests);

  useFocusEffect(
    useCallback(() => {
      setRequests(getRideRequests());
      if (
        requestedStatus === "pending" ||
        requestedStatus === "confirmed" ||
        requestedStatus === "declined"
      ) {
        setActiveTab(requestedStatus);
        router.setParams({ status: undefined });
      }
    }, [requestedStatus, router]),
  );

  const visibleRequests = useMemo(() => {
    const filtered = requests.filter((request) => request.status === activeTab);
    if (!selectedRideId) return filtered;
    return [...filtered].sort(
      (left, right) =>
        Number(right.rideId === selectedRideId) -
        Number(left.rideId === selectedRideId),
    );
  }, [activeTab, requests, selectedRideId]);

  const statusCounts = useMemo(
    () =>
      STATUSES.reduce(
        (counts, status) => {
          counts[status] = requests.filter(
            (request) => request.status === status,
          ).length;
          return counts;
        },
        { pending: 0, confirmed: 0, declined: 0 } as Record<
          RideRequestStatus,
          number
        >,
      ),
    [requests],
  );

  const pendingFareTotal = requests
    .filter((request) => request.status === "pending")
    .reduce(
      (total, request) => total + Number(request.fare.replace(/[^0-9]/g, "")),
      0,
    );

  const updateRequestStatus = (
    request: RideRequest,
    status: RideRequestStatus,
  ) => {
    updateRideRequestStatus(request.id, status);
    setRequests(getRideRequests());
    setActiveTab(status);
    if (status === "confirmed") {
      router.push({
        pathname: "/request-accepted",
        params: { requestId: request.id },
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Received Booking</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.push("/notifications")}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Ionicons name="notifications-outline" size={19} color="#34A853" />
        </TouchableOpacity>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="time" size={22} color="#34A853" />
          </View>
          <View style={styles.summaryMessage}>
            <Text style={styles.summaryTitle}>
              You have {statusCounts.pending} pending{" "}
              {statusCounts.pending === 1 ? "Booking" : "Bookings"}
            </Text>
            <Text style={styles.summarySubtitle}>
              Respond within the time limit{"\n"}to confirm ride
            </Text>
          </View>
          <View style={styles.totalEstimate}>
            <Text style={styles.totalLabel}>Total Est.</Text>
            <Text style={styles.totalAmount}>
              ₦ {pendingFareTotal.toLocaleString("en-NG")}.00
            </Text>
          </View>
        </View>

        <View style={styles.tabs}>
          {STATUSES.map((status) => {
            const isActive = activeTab === status;
            return (
              <TouchableOpacity
                key={status}
                style={[styles.tab, isActive && styles.activeTab]}
                onPress={() => setActiveTab(status)}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {visibleRequests.map((request) => (
          <RideBookingCard
            key={request.id}
            request={request}
            onChangeStatus={updateRequestStatus}
            onViewDetails={(requestId) =>
              router.push({
                pathname: "/passenger-booking-details",
                params: { requestId },
              })
            }
          />
        ))}
        {visibleRequests.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="file-tray-outline" size={30} color="#9CA3AF" />
            <Text style={styles.emptyText}>
              No {activeTab} bookings right now
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  header: {
    height: 54,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F8FEF5",
  },
  headerButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "semibold", fontSize: 18, color: "#111827" },
  container: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 30 },
  summaryCard: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E4F4E9",
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 8,
    marginBottom: 14,
  },
  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 20,
    backgroundColor: "#CDEBD5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  summaryMessage: { flex: 1 },
  summaryTitle: { fontFamily: "bold", fontSize: 16, color: "#374151" },
  summarySubtitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  totalEstimate: {
    borderLeftWidth: 2,
    borderLeftColor: "#C7E4CE",
    paddingLeft: 26,
    alignItems: "flex-end",
  },
  totalLabel: { fontFamily: "semibold", fontSize: 14, color: "#374151" },
  totalAmount: {
    fontFamily: "bold",
    fontSize: 14,
    color: "#34A853",
    marginTop: 3,
  },
  tabs: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 14,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#34A853",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: { backgroundColor: "#34A853" },
  tabText: { fontFamily: "semibold", fontSize: 14, color: "#34A853" },
  activeTabText: { color: "#FFFFFF" },
  emptyState: { alignItems: "center", paddingVertical: 42, gap: 8 },
  emptyText: { fontFamily: "medium", fontSize: 12, color: "#9CA3AF" },
});
