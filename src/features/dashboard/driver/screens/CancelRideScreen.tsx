import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  cancelUpcomingRide,
  getUpcomingRides,
} from "../data/upcomingRides";

const CANCELLATION_REASONS = [
  "Passenger requested",
  "Passenger didn't show up",
  "Too far / Not worth it",
  "Change of plans",
  "Other",
] as const;

type CancellationReason = (typeof CANCELLATION_REASONS)[number];

export default function CancelRideScreen() {
  const router = useRouter();
  const { rideId } = useLocalSearchParams<{
    rideId?: string | string[];
  }>();
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const ride = useMemo(
    () => getUpcomingRides().find((item) => item.id === selectedRideId) ?? null,
    [selectedRideId],
  );
  const [reason, setReason] = useState<CancellationReason>(
    "Too far / Not worth it",
  );
  const [details, setDetails] = useState("");

  const handleCancel = async () => {
    if (!ride) {
      Alert.alert("Ride unavailable", "This ride could not be found.");
      return;
    }

    try {
      const wasCancelled = await cancelUpcomingRide(
        ride.id,
        reason,
        details.trim(),
      );
      if (!wasCancelled) {
        Alert.alert("Ride not cancelled", "Please return and try again.");
        return;
      }

      router.dismissTo("/(driver-tabs)/ride");
    } catch (error) {
      console.error("[CancelRideScreen] Failed to cancel ride:", error);
      Alert.alert("Ride not cancelled", "Please try again.");
    }
  };

  if (!ride) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Cancel Ride</Text>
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
          <Text style={styles.notFoundText}>Ride details are unavailable.</Text>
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
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Cancel Ride</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>

        <View style={styles.warningCard}>
          <View style={styles.warningCopy}>
            <Text style={styles.warningTitle}>
              Are you sure you want{"\n"}to cancel this trip?
            </Text>
            <Text style={styles.warningSubtitle}>
              This action cannot be undone
            </Text>
          </View>
          <Ionicons name="warning-outline" size={27} color="#F04452" />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.routeCard}>
            <View style={styles.routeRow}>
              <View style={styles.markerColumn}>
                <View style={styles.fromMarker} />
                <View style={styles.markerLine} />
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.routeLabel}>From</Text>
                <Text style={styles.locationText}>
                  {ride.fromCity
                    ? `${ride.fromArea}, ${ride.fromCity}`
                    : ride.fromArea}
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
                  {ride.toCity
                    ? `${ride.toArea}, ${ride.toCity}`
                    : ride.toArea}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={19} color="#9CA3AF" />
            </View>
            <View style={styles.tripStats}>
              <View style={styles.statCard}>
                <Ionicons name="people" size={15} color="#111827" />
                <Text style={styles.statValue}>
                  {ride.passengersBooked}{" "}
                  {ride.passengersBooked === 1 ? "seat" : "seats"}
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{ride.fareFee}</Text>
                <Text style={styles.statCaption}>Fare/Seat</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{ride.departureTime}</Text>
                <Text style={styles.statCaption}>Today</Text>
              </View>
            </View>
          </View>

          <View style={styles.reasonSection}>
            <Text style={styles.sectionTitle}>Reason for cancellation</Text>
            {CANCELLATION_REASONS.map((option) => {
              const isSelected = reason === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={styles.reasonOption}
                  onPress={() => setReason(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                >
                  <View
                    style={[
                      styles.radio,
                      isSelected && styles.selectedRadio,
                    ]}
                  >
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                  <Text style={styles.reasonText}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.detailsLabel}>Additional details (optional)</Text>
          <TextInput
            style={styles.detailsInput}
            value={details}
            onChangeText={setDetails}
            multiline
            textAlignVertical="top"
            accessibilityLabel="Additional cancellation details"
          />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.footerButton, styles.backButton]}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.footerButton, styles.cancelButton]}
            onPress={handleCancel}
            accessibilityRole="button"
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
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
    marginBottom: 8,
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
  warningCard: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F8ECEA",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  warningCopy: { flex: 1 },
  warningTitle: {
    fontFamily: "medium",
    fontSize: 14,
    lineHeight: 16,
    color: "#F04452",
  },
  warningSubtitle: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#838485",
    marginTop: 6,
  },
  scrollContent: { paddingBottom: 14 },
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
    backgroundColor: "#D1D5DB",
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
  reasonSection: { marginTop: 16 },
  sectionTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginBottom: 4,
  },
  reasonOption: {
    minHeight: 27,
    flexDirection: "row",
    alignItems: "center",
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 7,
  },
  selectedRadio: { borderWidth: 2, borderColor: "#F04452" },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#F04452",
  },
  reasonText: { fontFamily: "regular", fontSize: 14, color: "#374151" },
  detailsLabel: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#374151",
    marginTop: 12,
    marginBottom: 4,
  },
  detailsInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    padding: 10,
    fontFamily: "regular",
    fontSize: 14,
    color: "#111827",
  },
  footer: { flexDirection: "row", gap: 12, paddingVertical: 8 },
  footerButton: {
    flex: 1,
    height: 52,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#9CA3AF",
  },
  cancelButton: { backgroundColor: "#F32937" },
  backButtonText: { fontFamily: "semibold", fontSize: 14, color: "#6B7280" },
  cancelButtonText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  notFoundText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
});
