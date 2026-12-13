import { Ionicons } from "@expo/vector-icons";
import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  completeDriverRide,
  loadDriverDashboardActivity,
} from "../data/driverDashboardActivity";
import {
  completeUpcomingRide,
  getUpcomingRides,
  loadCreatedUpcomingRides,
} from "../data/upcomingRides";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

export default function RideInProgressScreen() {
  const router = useRouter();
  const { rideId } = useLocalSearchParams<{
    rideId?: string | string[];
  }>();
  const requestedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const [ride, setRide] = useState<UpcomingRideItem | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isCurrent = true;

      const loadRide = async () => {
        setLoading(true);
        try {
          await loadCreatedUpcomingRides();
          const activity = requestedRideId
            ? null
            : await loadDriverDashboardActivity();
          const activeRideId = requestedRideId ?? activity?.activeRideId;
          const selectedRide =
            getUpcomingRides().find((item) => item.id === activeRideId) ?? null;

          if (isCurrent) setRide(selectedRide);
        } catch (error) {
          console.error("[RideInProgressScreen] Failed to load ride:", error);
          if (isCurrent) {
            setRide(null);
            Alert.alert(
              "Ride unavailable",
              "Ride details could not be loaded. Please try again.",
            );
          }
        } finally {
          if (isCurrent) setLoading(false);
        }
      };

      loadRide();
      return () => {
        isCurrent = false;
      };
    }, [requestedRideId]),
  );

  const handleShare = async () => {
    if (!ride) return;
    try {
      await Share.share({
        message: `Ride in progress: ${ride.fromArea}, ${ride.fromCity} to ${ride.toArea}, ${ride.toCity}.`,
      });
    } catch (error) {
      console.error("[RideInProgressScreen] Failed to share ride:", error);
      Alert.alert("Unable to share ride", "Please try again.");
    }
  };

  const finishRide = async () => {
    if (!ride) return;
    try {
      const completed = await completeUpcomingRide(ride.id);
      if (!completed) {
        Alert.alert(
          "Ride unavailable",
          "This ride is already completed or cancelled.",
        );
        return;
      }

      await completeDriverRide(ride.id);
      const farePerSeat = Number(ride.fareFee.replace(/[^\d]/g, ""));
      const totalEarning = `₦ ${(
        farePerSeat * ride.seats
      ).toLocaleString("en-NG")}`;
      router.replace({
        pathname: "/ride-completed",
        params: {
          destination:
            ride.distance === "—"
              ? `${ride.toArea}, ${ride.toCity}`
              : ride.distance,
          duration: ride.estTime,
          passengers: String(ride.passengersBooked),
          farePerSeat: ride.fareFee,
          totalEarning,
        },
      });
    } catch (error) {
      console.error("[RideInProgressScreen] Failed to complete ride:", error);
      Alert.alert("Unable to complete ride", "Please try again.");
    }
  };

  const confirmRideCompletion = () => {
    Alert.alert(
      "Complete ride",
      "Are you sure you want to mark this ride as completed?",
      [
        { text: "Keep riding", style: "cancel" },
        {
          text: "Complete ride",
          onPress: () => {
            void finishRide();
          },
        },
      ],
    );
  };

  const openRideDetails = () => {
    if (!ride) return;
    router.push({
      pathname: "/ongoing-ride-details",
      params: { rideId: ride.id },
    });
  };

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
            <Ionicons name="chevron-back" size={21} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ride in Progress</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() =>
              Alert.alert(
                "Ride support",
                "Support contact is not available yet.",
              )
            }
            accessibilityRole="button"
            accessibilityLabel="Ride support"
          >
            <Ionicons name="headset-outline" size={18} color="#34A853" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="small" color="#34A853" />
          </View>
        ) : ride ? (
          <>
            <View style={styles.map}>
              <MapIllustration />

              <View style={styles.tripCard}>
                <View style={styles.tripCardText}>
                  <Text style={styles.tripTitle}>Trip in progress</Text>
                  <Text style={styles.tripSubtitle}>Ride to Destination</Text>
                  <Text style={styles.tripDuration}>
                    {ride.estTime === "—" ? "30 min" : ride.estTime}
                  </Text>
                </View>
                <View style={styles.locateButton}>
                  <Ionicons name="navigate" size={17} color="#4195F6" />
                </View>
              </View>

              <View style={styles.routeCallout}>
                <View style={styles.routeCalloutTitle}>
                  <Ionicons name="bicycle-outline" size={13} color="#FFFFFF" />
                  <Text style={styles.calloutTime}>23 min</Text>
                </View>
                <Text style={styles.calloutDistance}>2.00 km</Text>
              </View>

              <View style={styles.pin}>
                <Ionicons name="location" size={38} color="#F04444" />
                <View style={styles.pinCenter} />
              </View>

              <View style={styles.stopsCard}>
                <View style={styles.stopRow}>
                  <View style={styles.stopDetails}>
                    <Text style={styles.stopLabel}>Next Stop</Text>
                    <Text style={styles.stopName}>
                      {ride.fromArea}, {ride.fromCity}
                    </Text>
                  </View>
                  <View style={styles.stopTime}>
                    <Text style={styles.stopTimeLabel}>ETA</Text>
                    <Text style={styles.stopTimeValue}>07:45 AM</Text>
                  </View>
                </View>
                <View style={styles.stopDivider} />
                <View style={styles.stopRow}>
                  <View style={styles.stopDetails}>
                    <Text style={styles.stopLabel}>Drop Off</Text>
                    <Text style={styles.stopName}>{ride.toArea}</Text>
                  </View>
                  <View style={styles.stopTime}>
                    <Text style={styles.stopTimeLabel}>ETA</Text>
                    <Text style={styles.stopTimeValue}>08:00 AM</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.secondaryAction}
                onPress={() => void handleShare()}
                accessibilityRole="button"
                accessibilityLabel="Share ride"
              >
                <Ionicons name="share-social" size={20} color="#31A957" />
                <Text style={styles.secondaryActionText}>Share</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryAction}
                onPress={openRideDetails}
                accessibilityRole="button"
                accessibilityLabel="Ride details"
              >
                <Ionicons name="people" size={22} color="#31A957" />
                <Text style={styles.secondaryActionText}>Ride details</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.completeAction}
                onPress={confirmRideCompletion}
                accessibilityRole="button"
              >
                <Ionicons name="car-outline" size={21} color="#FFFFFF" />
                <Text style={styles.completeActionText}>Ride Completed</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Ride unavailable</Text>
            <Text style={styles.emptyMessage}>
              This ride could not be found. Return to your rides and try again.
            </Text>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityRole="button"
            >
              <Text style={styles.backButtonText}>Go back</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function MapIllustration() {
  return (
    <View style={styles.mapBase}>
      <View style={[styles.park, styles.parkOne]} />
      <View style={[styles.park, styles.parkTwo]} />
      <View style={[styles.park, styles.parkThree]} />
      <View style={[styles.road, styles.roadOne]} />
      <View style={[styles.road, styles.roadTwo]} />
      <View style={[styles.road, styles.roadThree]} />
      <View style={[styles.road, styles.roadFour]} />
      <View style={[styles.road, styles.roadFive]} />
      <View style={[styles.route, styles.routeOne]} />
      <View style={[styles.route, styles.routeTwo]} />
      <View style={[styles.route, styles.routeThree]} />
      <View style={[styles.route, styles.routeFour]} />
      <View style={[styles.route, styles.routeFive]} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 16 },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  map: {
    flex: 1,
    minHeight: 330,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#EAF0EA",
    position: "relative",
  },
  mapBase: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: "hidden",
    backgroundColor: "#EAF0EA",
  },
  park: {
    position: "absolute",
    backgroundColor: "#C9E6D4",
    borderRadius: 14,
  },
  parkOne: { width: "28%", height: "18%", top: "-2%", left: "42%" },
  parkTwo: { width: "24%", height: "14%", top: "48%", left: "3%" },
  parkThree: { width: "30%", height: "14%", top: "66%", right: "-6%" },
  road: {
    position: "absolute",
    height: 12,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#D5DDD8",
    width: "130%",
    left: "-15%",
  },
  roadOne: { top: "17%", transform: [{ rotate: "-13deg" }] },
  roadTwo: { top: "36%", transform: [{ rotate: "22deg" }] },
  roadThree: { top: "62%", transform: [{ rotate: "-19deg" }] },
  roadFour: { top: "79%", transform: [{ rotate: "12deg" }] },
  roadFive: {
    top: "43%",
    left: "14%",
    width: "100%",
    transform: [{ rotate: "68deg" }],
  },
  route: {
    position: "absolute",
    height: 6,
    borderRadius: 4,
  },
  routeOne: {
    width: "28%",
    left: "-2%",
    top: "67%",
    backgroundColor: "#4388F5",
    transform: [{ rotate: "-11deg" }],
  },
  routeTwo: {
    width: "23%",
    left: "22%",
    top: "61%",
    backgroundColor: "#EE4C3D",
    transform: [{ rotate: "-23deg" }],
  },
  routeThree: {
    width: "23%",
    left: "42%",
    top: "49%",
    backgroundColor: "#F5AA2C",
    transform: [{ rotate: "-49deg" }],
  },
  routeFour: {
    width: "25%",
    left: "58%",
    top: "32%",
    backgroundColor: "#4388F5",
    transform: [{ rotate: "-55deg" }],
  },
  routeFive: {
    width: "25%",
    left: "75%",
    top: "13%",
    backgroundColor: "#4388F5",
    transform: [{ rotate: "-52deg" }],
  },
  tripCard: {
    position: "absolute",
    top: 12,
    left: 10,
    right: 10,
    minHeight: 82,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    elevation: 3,
  },
  tripCardText: { flex: 1 },
  tripTitle: { fontFamily: "semibold", fontSize: 16, color: "#111827" },
  tripSubtitle: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#525B63",
    marginTop: 10,
  },
  tripDuration: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#31A957",
    marginTop: 2,
  },
  locateButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F4F7FA",
    alignItems: "center",
    justifyContent: "center",
  },
  routeCallout: {
    position: "absolute",
    left: 7,
    top: "34%",
    minWidth: 94,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: "#2476D2",
    elevation: 2,
  },
  routeCalloutTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  calloutTime: { fontFamily: "medium", fontSize: 14, color: "#FFFFFF" },
  calloutDistance: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#FFFFFF",
    marginTop: 1,
  },
  pin: {
    position: "absolute",
    left: "8%",
    top: "63%",
    width: 36,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  pinCenter: {
    position: "absolute",
    top: 8,
    left: 13,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
  },
  stopsCard: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 8,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 3,
  },
  stopRow: {
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stopDetails: { flex: 1 },
  stopLabel: { fontFamily: "regular", fontSize: 14, color: "#929AA2" },
  stopName: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#202428",
    marginTop: 3,
  },
  stopTime: { alignItems: "flex-end", minWidth: 62 },
  stopTimeLabel: { fontFamily: "medium", fontSize: 14, color: "#59636B" },
  stopTimeValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
    marginTop: 2,
  },
  stopDivider: { height: StyleSheet.hairlineWidth, backgroundColor: "#D9DEDC" },
  actions: {
    flexDirection: "row",
    gap: 7,
    paddingTop: 12,
    paddingBottom: 4,
  },
  secondaryAction: {
    flex: 1,
    minHeight: 58,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#E1E5E3",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  secondaryActionText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#31A957",
  },
  completeAction: {
    flex: 1.15,
    minHeight: 58,
    borderRadius: 9,
    backgroundColor: "#31A957",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  completeActionText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#FFFFFF",
  },
  loadingState: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  emptyTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
  },
  emptyMessage: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 19,
    marginTop: 6,
  },
  backButton: {
    backgroundColor: "#34A853",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 11,
    marginTop: 18,
  },
  backButtonText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#FFFFFF",
  },
});
