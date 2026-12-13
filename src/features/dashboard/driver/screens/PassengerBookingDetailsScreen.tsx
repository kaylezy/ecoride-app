import { Ionicons } from "@expo/vector-icons";
import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getRideRequests, updateRideRequestStatus } from "../data/rideBookings";
import {
  getUpcomingRides,
  loadCreatedUpcomingRides,
  UPCOMING_RIDES,
} from "../data/upcomingRides";
import {
  UpcomingRideItem,
  UpcomingRidePassenger,
} from "../types/upcomingRideTypes";
import { RideRequestStatus } from "../types/rideRequestTypes";

export default function PassengerBookingDetailsScreen() {
  const router = useRouter();
  const { requestId, rideId, passengerId, context } = useLocalSearchParams<{
    requestId?: string | string[];
    rideId?: string | string[];
    passengerId?: string | string[];
    context?: string | string[];
  }>();
  const selectedRequestId = Array.isArray(requestId)
    ? requestId[0]
    : requestId;
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const selectedPassengerId = Array.isArray(passengerId)
    ? passengerId[0]
    : passengerId;
  const pageContext = Array.isArray(context) ? context[0] : context;
  const isOngoingTrip = pageContext === "ongoing";
  const request = useMemo(
    () =>
      getRideRequests().find((item) => item.id === selectedRequestId) ?? null,
    [selectedRequestId],
  );
  const [ongoingDetails, setOngoingDetails] = useState<{
    ride: UpcomingRideItem;
    passenger: UpcomingRidePassenger;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isOngoingTrip) {
        setLoading(false);
        return;
      }

      let isCurrent = true;
      const loadOngoingPassenger = async () => {
        setLoading(true);
        try {
          await loadCreatedUpcomingRides();
          const ongoingRide =
            getUpcomingRides().find(
              (item) => item.id === selectedRideId,
            ) ?? null;
          const passenger =
            ongoingRide?.passengers.find(
              (item) => item.id === selectedPassengerId,
            ) ?? null;

          if (isCurrent) {
            setOngoingDetails(
              ongoingRide && passenger ? { ride: ongoingRide, passenger } : null,
            );
          }
        } catch (error) {
          console.error(
            "[PassengerBookingDetailsScreen] Failed to load ongoing passenger:",
            error,
          );
          if (isCurrent) {
            setOngoingDetails(null);
            Alert.alert(
              "Passenger details unavailable",
              "Passenger details could not be loaded. Please try again.",
            );
          }
        } finally {
          if (isCurrent) setLoading(false);
        }
      };

      loadOngoingPassenger();
      return () => {
        isCurrent = false;
      };
    }, [isOngoingTrip, selectedPassengerId, selectedRideId]),
  );

  const bookingRide = useMemo(
    () => UPCOMING_RIDES.find((item) => item.id === request?.rideId) ?? null,
    [request?.rideId],
  );
  const ride = isOngoingTrip ? ongoingDetails?.ride ?? null : bookingRide;
  const ongoingPassenger = isOngoingTrip ? ongoingDetails?.passenger : null;
  const passengerName = ongoingPassenger?.name ?? request?.passengerName;
  const passengerAvatar = ongoingPassenger?.avatar ?? request?.avatar;
  const passengerPhone = ongoingPassenger?.phoneNumber ?? request?.phoneNumber;
  const pickupTime = ongoingPassenger?.pickupTime ?? request?.departureTime;
  const passengerCount = ongoingPassenger ? 1 : request?.passengerCount;
  const fare = ride?.fareFee ?? request?.fare;
  const departureDate = ride?.departureDate ?? request?.departureDate;
  const departureTime = pickupTime ?? ride?.departureTime;
  const repeatRide = ride?.repeatRide ?? request?.repeatRide ?? false;

  const contactPassenger = async (method: "call" | "message") => {
    if (!passengerPhone) {
      Alert.alert(
        "Contact unavailable",
        "This passenger has not added a phone number.",
      );
      return;
    }

    const url = `${method === "call" ? "tel" : "sms"}:${passengerPhone}`;
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error("[PassengerBookingDetailsScreen] Failed to open contact:", error);
      Alert.alert("Unable to contact passenger", "Please try again later.");
    }
  };

  const updateStatus = (status: RideRequestStatus) => {
    if (!request || isOngoingTrip) return;
    updateRideRequestStatus(request.id, status);
    if (status === "confirmed") {
      router.push({
        pathname: "/request-accepted",
        params: { requestId: request.id },
      });
      return;
    }
    router.back();
  };

  const openReportPassenger = () => {
    if (!selectedRideId || !selectedPassengerId) {
      Alert.alert(
        "Report unavailable",
        "Ride and passenger details could not be found.",
      );
      return;
    }

    router.push({
      pathname: "/report-passenger",
      params: {
        rideId: selectedRideId,
        passengerId: selectedPassengerId,
      },
    });
  };

  if (isOngoingTrip && loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Passenger Details</Text>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="#34A853" />
        </View>
      </SafeAreaView>
    );
  }

  if ((!isOngoingTrip && !request) || !ride || !passengerName) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Passenger Details</Text>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>
            Passenger booking details are unavailable.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Passenger Details</Text>
          <TouchableOpacity
            style={styles.iconButton}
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
          <View style={styles.profileCard}>
            <Image
              source={
                passengerAvatar
                  ? { uri: passengerAvatar }
                  : require("../../../../../assets/images/passenger.png")
              }
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.passengerName}>{passengerName}</Text>
                <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
              </View>
              <TouchableOpacity
                style={styles.profileButton}
                onPress={() =>
                  Alert.alert(
                    "Profile unavailable",
                    "Passenger profiles are not available yet.",
                  )
                }
                accessibilityRole="button"
              >
                <Text style={styles.profileButtonText}>View Profile</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.contactActions}>
              <TouchableOpacity
                style={styles.contactButton}
                onPress={() => contactPassenger("call")}
                accessibilityRole="button"
                accessibilityLabel="Call passenger"
              >
                <Ionicons name="call" size={18} color="#34A853" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.contactButton}
                onPress={() => contactPassenger("message")}
                accessibilityRole="button"
                accessibilityLabel="Message passenger"
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={18}
                  color="#34A853"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.routeCard}>
            <View style={styles.routeRow}>
              <View style={styles.routeMarkerColumn}>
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
              <View style={styles.routeMarkerColumn}>
                <View style={styles.toMarker}>
                  <Ionicons name="location" size={13} color="#F04452" />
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
                  {passengerCount} {passengerCount === 1 ? "seat" : "seats"}
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{fare}</Text>
                <Text style={styles.statCaption}>Fare/Seat</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{departureTime}</Text>
                <Text style={styles.statCaption}>{departureDate}</Text>
              </View>
            </View>
          </View>

          <View style={styles.rideTypeSection}>
            <Text style={styles.sectionLabel}>Ride Type</Text>
            <View style={styles.rideTypeCard}>
              <View style={styles.rideTypeRow}>
                <View style={styles.typeIcon}>
                  <Ionicons
                    name="arrow-forward"
                    size={14}
                    color="#9CA3AF"
                  />
                </View>
                <Text style={styles.rideTypeText}>
                  {repeatRide ? "Repeat ride" : "One-way"}
                </Text>
                <View
                  style={[
                    styles.toggleTrack,
                    !repeatRide && styles.toggleTrackActive,
                  ]}
                >
                  <View
                    style={[
                      styles.toggleThumb,
                      !repeatRide && styles.toggleThumbActive,
                    ]}
                  />
                </View>
              </View>
            </View>
            <View style={[styles.rideTypeCard, styles.repeatCard]}>
              <View style={styles.rideTypeRow}>
                <View style={styles.repeatIcon} />
                <Text style={styles.rideTypeText}>Repeat Ride</Text>
                <Text style={styles.repeatValue}>
                  {ride.repeatRide ? "2 days" : "Off"}
                </Text>
                <Ionicons name="chevron-down" size={17} color="#9CA3AF" />
              </View>
            </View>
          </View>
        </ScrollView>

        {isOngoingTrip ? (
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.footerButton, styles.declineButton]}
              onPress={openReportPassenger}
              accessibilityRole="button"
            >
              <Text style={styles.declineText}>Report passenger</Text>
            </TouchableOpacity>
          </View>
        ) : request?.status === "pending" ? (
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.footerButton, styles.declineButton]}
              onPress={() => updateStatus("declined")}
              accessibilityRole="button"
            >
              <Text style={styles.declineText}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.footerButton, styles.acceptButton]}
              onPress={() => updateStatus("confirmed")}
              accessibilityRole="button"
            >
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
          </View>
        ) : null}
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
  iconButton: {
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
  headerTitle: { fontFamily: "semibold", fontSize: 16, color: "#111827" },
  scrollContent: { paddingBottom: 16 },
  profileCard: {
    minHeight: 86,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#34A853",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EAF4EC",
  },
  profileInfo: { flex: 1, marginLeft: 8 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  passengerName: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#FFFFFF",
  },
  profileButton: {
    alignSelf: "flex-start",
    backgroundColor: "#E4F4E9",
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginTop: 4,
  },
  profileButtonText: { fontFamily: "medium", fontSize: 12, color: "#34A853" },
  contactActions: { flexDirection: "row", gap: 8 },
  contactButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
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
  routeMarkerColumn: {
    width: 28,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  fromMarker: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#34A853",
    backgroundColor: "#FFFFFF",
  },
  markerLine: {
    position: "absolute",
    top: 34,
    width: 1,
    height: 20,
    backgroundColor: "#D1D5DB",
  },
  toMarker: {
    width: 16,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  locationInfo: { flex: 1 },
  routeLabel: { fontFamily: "medium", fontSize: 14, color: "#374151" },
  locationText: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  tripStats: { flexDirection: "row", gap: 7, marginTop: 8 },
  statCard: {
    flex: 1,
    minHeight: 34,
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
  statCaption: { fontFamily: "regular", fontSize: 12, color: "#9CA3AF" },
  rideTypeSection: { marginTop: 18 },
  sectionLabel: {
    fontFamily: "bold",
    fontSize: 14,
    color: "#9CA3AF",
    marginBottom: 4,
  },
  rideTypeCard: {
    minHeight: 42,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    paddingHorizontal: 10,
    justifyContent: "center",
    shadowColor: "#152B3C",
    shadowOpacity: 0.04,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  repeatCard: { marginTop: 9 },
  rideTypeRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  typeIcon: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  repeatIcon: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 9,
  },
  rideTypeText: { flex: 1, fontFamily: "regular", fontSize: 14, color: "#374151" },
  repeatValue: { fontFamily: "regular", fontSize: 14, color: "#9CA3AF" },
  toggleTrack: {
    width: 28,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#D1D5DB",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  toggleTrackActive: {
    backgroundColor: "#34A853",
    alignItems: "flex-end",
  },
  toggleThumb: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
  },
  toggleThumbActive: { alignSelf: "flex-end" },
  footer: { flexDirection: "row", gap: 12, paddingVertical: 8 },
  footerButton: {
    flex: 1,
    height: 48,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  declineButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF7A84",
  },
  acceptButton: { backgroundColor: "#34A853" },
  declineText: { fontFamily: "semibold", fontSize: 14, color: "#F04452" },
  acceptText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  notFound: { flex: 1, alignItems: "center", justifyContent: "center" },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  notFoundText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
});
