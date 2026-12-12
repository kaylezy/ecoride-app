import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getRideRequests } from "../data/rideBookings";
import { UPCOMING_RIDES } from "../data/upcomingRides";

export default function RequestAcceptedScreen() {
  const router = useRouter();
  const { requestId } = useLocalSearchParams<{
    requestId?: string | string[];
  }>();
  const selectedRequestId = Array.isArray(requestId) ? requestId[0] : requestId;
  const request = useMemo(
    () =>
      getRideRequests().find((item) => item.id === selectedRequestId) ?? null,
    [selectedRequestId],
  );
  const ride = useMemo(
    () => UPCOMING_RIDES.find((item) => item.id === request?.rideId) ?? null,
    [request?.rideId],
  );

  const goToConfirmedBookings = () => {
    router.dismissTo({
      pathname: "/ride-request",
      params: { status: "confirmed" },
    });
  };

  const goToDashboard = () => {
    router.replace("/(driver-tabs)" as any);
  };

  if (!request || !ride) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={goToConfirmedBookings}
            accessibilityRole="button"
            accessibilityLabel="Go to confirmed bookings"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Request Accepted</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>
            Accepted booking details are unavailable.
          </Text>
        </View>
        <View style={styles.footer}>
          <FooterButton label="Go Back" onPress={goToConfirmedBookings} />
          <FooterButton label="Dashboard" onPress={goToDashboard} primary />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={goToConfirmedBookings}
            accessibilityRole="button"
            accessibilityLabel="Go to confirmed bookings"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Request Accepted</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.confirmation}>
            <View style={styles.successCircle}>
              <View style={styles.successCircle2}>
                <Ionicons name="checkmark" size={58} color="#FFFFFF" />
              </View>
            </View>
            <Text style={styles.confirmationTitle}>Request Accepted!</Text>
            <Text style={styles.confirmationMessage}>
              {request.passengerName} has been notified
            </Text>
          </View>

          <View style={styles.routeCard}>
            <View style={styles.routeRow}>
              <View style={styles.markerColumn}>
                <View style={styles.fromMarker} />
                <View style={styles.markerLine} />
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.routeLabel}>From</Text>
                <Text style={styles.locationText}>
                  {ride.fromArea}, {ride.fromCity}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={19} color="#9CA3AF" />
            </View>
            <View style={styles.routeRow}>
              <View style={styles.markerColumn}>
                <View style={styles.toMarker}>
                  <Ionicons name="location" size={14} color="#F04452" />
                </View>
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.routeLabel}>To</Text>
                <Text style={styles.locationText}>
                  {ride.toArea}, {ride.toCity}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={19} color="#9CA3AF" />
            </View>
            <View style={styles.tripStats}>
              <View style={styles.statCard}>
                <Ionicons name="people" size={15} color="#111827" />
                <Text style={styles.statValue}>
                  {request.passengerCount}{" "}
                  {request.passengerCount === 1 ? "seat" : "seats"}
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{request.fare}</Text>
                <Text style={styles.statCaption}>Fare/Seat</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{request.departureTime}</Text>
                <Text style={styles.statCaption}>Today</Text>
              </View>
            </View>
          </View>
          <Text style={styles.reminder}>
            Navigate to pickup location and be on time.
          </Text>
        </ScrollView>

        <View style={styles.footer}>
          <FooterButton label="Go Back" onPress={goToConfirmedBookings} />
          <FooterButton label="Dashboard" onPress={goToDashboard} primary />
        </View>
      </View>
    </SafeAreaView>
  );
}

interface FooterButtonProps {
  label: string;
  onPress: () => void;
  primary?: boolean;
}

function FooterButton({ label, onPress, primary = false }: FooterButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.footerButton, primary && styles.primaryButton]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={[styles.footerButtonText, primary && styles.primaryText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 16 },
  header: {
    height: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEF0F1",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  scrollContent: { flexGrow: 1, paddingBottom: 8 },
  confirmation: { alignItems: "center", paddingTop: 16, paddingBottom: 26 },
  successCircle: {
    width: 138,
    height: 138,
    borderRadius: 68,
    borderWidth: 2,
    borderColor: "#34A853",
    backgroundColor: "#f1f4f2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 26,
  },
  successCircle2: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderColor: "#34A853",
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  confirmationTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
  },
  confirmationMessage: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#374151",
    marginTop: 3,
  },
  routeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 10,
    shadowColor: "#152B3C",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  routeRow: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EEF0F1",
  },
  markerColumn: {
    width: 30,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  fromMarker: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#34A853",
    backgroundColor: "#FFFFFF",
  },
  markerLine: {
    position: "absolute",
    top: 36,
    width: 1,
    height: 19,
    backgroundColor: "#9CA3AF",
  },
  toMarker: {
    width: 18,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  locationInfo: { flex: 1 },
  routeLabel: { fontFamily: "medium", fontSize: 14, color: "#111827" },
  locationText: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  tripStats: { flexDirection: "row", gap: 8, marginTop: 8 },
  statCard: {
    flex: 1,
    minHeight: 40,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  statValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    textAlign: "center",
  },
  statCaption: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  reminder: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#374151",
    marginTop: 10,
  },
  footer: { flexDirection: "row", gap: 12, paddingVertical: 8 },
  footerButton: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#9CA3AF",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: { backgroundColor: "#34A853", borderColor: "#34A853" },
  footerButtonText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#6B7280",
  },
  primaryText: { color: "#FFFFFF" },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  notFoundText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
});
