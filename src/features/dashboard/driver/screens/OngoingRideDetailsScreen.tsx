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
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { loadCreatedUpcomingRides, getUpcomingRides } from "../data/upcomingRides";
import {
  UpcomingRideItem,
  UpcomingRidePassenger,
} from "../types/upcomingRideTypes";
import { RideDetailsTripInfo } from "../components/ride-details-trip-info";

export default function OngoingRideDetailsScreen() {
  const router = useRouter();
  const { rideId } = useLocalSearchParams<{
    rideId?: string | string[];
  }>();
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const [ride, setRide] = useState<UpcomingRideItem | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isCurrent = true;

      const loadRide = async () => {
        setLoading(true);
        try {
          await loadCreatedUpcomingRides();
          const currentRide =
            getUpcomingRides().find((item) => item.id === selectedRideId) ??
            null;
          if (isCurrent) setRide(currentRide);
        } catch (error) {
          console.error("[OngoingRideDetailsScreen] Failed to load ride:", error);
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
    }, [selectedRideId]),
  );

  const messagePassenger = async (passenger: UpcomingRidePassenger) => {
    if (!passenger.phoneNumber) {
      Alert.alert(
        "Contact unavailable",
        `${passenger.name} has not added a phone number.`,
      );
      return;
    }

    try {
      await Linking.openURL(`sms:${passenger.phoneNumber}`);
    } catch (error) {
      console.error(
        "[OngoingRideDetailsScreen] Failed to message passenger:",
        error,
      );
      Alert.alert("Unable to message passenger", "Please try again later.");
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <PageHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />
        <View style={styles.loading}>
          <ActivityIndicator size="small" color="#34A853" />
        </View>
      </SafeAreaView>
    );
  }

  if (!ride) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <PageHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Ride details unavailable</Text>
          <Text style={styles.emptyMessage}>
            This ride could not be found. Return to the ride in progress and try
            again.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backButtonText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const farePerSeat = Number(ride.fareFee.replace(/[^\d]/g, ""));
  const estimatedEarning = `₦ ${(
    farePerSeat * ride.seats
  ).toLocaleString("en-NG")}`;
  const passengers = ride.passengers.filter(
    (passenger) => passenger.bookingStatus !== "declined",
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <PageHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.statusCard}>
            <View style={styles.statusIcon}>
              <Ionicons name="time" size={22} color="#34A853" />
            </View>
            <View style={styles.statusDetails}>
              <Text style={styles.confirmedText}>This ride is confirmed</Text>
              <Text style={styles.dateText}>{ride.departureDate}</Text>
              <Text style={styles.departureText}>{ride.departureTime}</Text>
            </View>
            <View style={styles.progressSummary}>
              <Text style={styles.progressText}>Ride in progress</Text>
              <Text style={styles.distanceText}>
                {ride.distance === "—" ? "—" : ride.distance}
              </Text>
            </View>
          </View>

          <View style={styles.routeCard}>
            <View style={styles.rideIdRow}>
              <Text style={styles.rideIdLabel}>Ride ID</Text>
              <View style={styles.rideIdValueRow}>
                <Text style={styles.rideIdValue}>
                  ID: {formatRideId(ride.id)}
                </Text>
                <Ionicons name="copy-outline" size={12} color="#34A853" />
              </View>
            </View>
            <View style={styles.routeDetails}>
              <View style={styles.routeColumn}>
                <View style={styles.routeIndicator}>
                  <View style={styles.pickupDot} />
                  <View style={styles.routeLine}>
                    <View style={styles.routeDash} />
                    <View style={styles.routeDash} />
                    <View style={styles.routeDash} />
                    <View style={styles.routeDash} />
                  </View>
                  <View style={styles.dropoffDot} />
                </View>
                <View style={styles.stops}>
                  <View>
                    <Text style={styles.stopLabel}>Pick up</Text>
                    <Text style={styles.stopValue}>{ride.fromArea}</Text>
                  </View>
                  <View>
                    <Text style={styles.stopLabel}>Drop off</Text>
                    <Text style={styles.stopValue}>{ride.toArea}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.metaColumn}>
                <View>
                  <Text style={styles.metaLabel}>Est. Distance</Text>
                  <Text style={styles.metaValue}>
                    {ride.distance === "—" ? "—" : ride.distance}
                  </Text>
                </View>
                <View>
                  <Text style={styles.metaLabel}>Est. Duration</Text>
                  <Text style={styles.metaValue}>
                    {ride.estTime === "—" ? "—" : ride.estTime}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.fareCard}>
            <SummaryItem label="Offer per Seat" value={ride.fareFee} />
            <View style={styles.summaryDivider} />
            <SummaryItem label="Est Earning" value={estimatedEarning} />
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Available Seat</Text>
              <View style={styles.seatRow}>
                <Ionicons name="car-outline" size={14} color="#34A853" />
                <Text style={styles.availableSeat}>{ride.availableSeats}</Text>
              </View>
            </View>
          </View>

          <View style={styles.passengerCard}>
            {passengers.length > 0 ? (
              passengers.map((passenger, index) => (
                <View
                  key={passenger.id}
                  style={[
                    styles.passengerRow,
                    index < passengers.length - 1 && styles.passengerDivider,
                  ]}
                >
                  <Image
                    source={
                      passenger.avatar
                        ? { uri: passenger.avatar }
                        : require("../../../../../assets/images/passenger.png")
                    }
                    style={styles.avatar}
                  />
                  <View style={styles.passengerInfo}>
                    <Text style={styles.passengerName} numberOfLines={1}>
                      {passenger.name}
                    </Text>
                    <TouchableOpacity
                      style={styles.viewDetailsButton}
                      onPress={() =>
                        router.push({
                          pathname: "/passenger-booking-details",
                          params: {
                            context: "ongoing",
                            rideId: ride.id,
                            passengerId: passenger.id,
                          },
                        })
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`View ${passenger.name}'s details`}
                    >
                      <Text style={styles.viewDetailsText}>View details</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.requestPaymentButton}
                    onPress={() =>
                      Alert.alert(
                        "Request payment",
                        "Payment requests are not connected yet.",
                      )
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Request payment from ${passenger.name}`}
                  >
                    <Text style={styles.requestPaymentText}>
                      Request{"\n"}payment
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.messageButton}
                    onPress={() => void messagePassenger(passenger)}
                    accessibilityRole="button"
                    accessibilityLabel={`Message ${passenger.name}`}
                  >
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={26}
                      color="#34A853"
                    />
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <Text style={styles.noPassengers}>
                No passengers are onboard for this ride yet.
              </Text>
            )}
          </View>

          <RideDetailsTripInfo
            ride={ride}
            estimatedEarning={estimatedEarning}
          />
        </ScrollView>

        <TouchableOpacity
          style={styles.inProgressButton}
          onPress={() => router.back()}
          accessibilityRole="button"
        >
          <Text style={styles.inProgressButtonText}>Ride in progress</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

interface PageHeaderProps {
  onBack: () => void;
  onNotifications: () => void;
}

function PageHeader({ onBack, onNotifications }: PageHeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={21} color="#111827" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Ride Details</Text>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={onNotifications}
        accessibilityRole="button"
        accessibilityLabel="Notifications"
      >
        <Ionicons name="notifications-outline" size={18} color="#34A853" />
      </TouchableOpacity>
    </View>
  );
}

interface SummaryItemProps {
  label: string;
  value: string;
}

function SummaryItem({ label, value }: SummaryItemProps) {
  return (
    <View style={styles.summaryItem}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue}>{value}</Text>
    </View>
  );
}

function formatRideId(id: string) {
  const digits = id.replace(/\D/g, "").slice(-8);
  return digits ? digits.padStart(8, "0") : id;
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
  scrollContent: { paddingTop: 4, paddingBottom: 8 },
  statusCard: {
    minHeight: 53,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E6F4EA",
    borderRadius: 9,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 8,
  },
  statusIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#D2EEDD",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 7,
  },
  statusDetails: { flex: 1, minWidth: 0 },
  confirmedText: { fontFamily: "bold", fontSize: 14, color: "#34A853" },
  dateText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#879099",
    marginTop: 2,
  },
  departureText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#202428",
    marginTop: 1,
  },
  progressSummary: {
    minWidth: 82,
    borderLeftWidth: 1,
    borderLeftColor: "#D1E6D7",
    paddingLeft: 9,
  },
  progressText: { fontFamily: "semibold", fontSize: 12, color: "#454D54" },
  distanceText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#34A853",
    marginTop: 3,
  },
  routeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#EDF0F1",
  },
  rideIdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  rideIdLabel: { fontFamily: "semibold", fontSize: 14, color: "#374151" },
  rideIdValueRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  rideIdValue: { fontFamily: "semibold", fontSize: 12, color: "#34A853" },
  routeDetails: { flexDirection: "row", minHeight: 56 },
  routeColumn: {
    flex: 1,
    flexDirection: "row",
    borderRightWidth: 1,
    borderRightColor: "#E5E7EB",
  },
  routeIndicator: { width: 13, alignItems: "center", paddingTop: 3 },
  pickupDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F04452",
  },
  routeLine: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  routeDash: {
    width: 2,
    height: 3,
    borderRadius: 1,
    backgroundColor: "#34A853",
  },
  dropoffDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#34A853",
  },
  stops: { flex: 1, justifyContent: "space-between", paddingLeft: 5 },
  stopLabel: { fontFamily: "regular", fontSize: 14, color: "#818A92" },
  stopValue: { fontFamily: "semibold", fontSize: 14, color: "#202428", marginBottom: 10, },
  metaColumn: {
    width: "43%",
    justifyContent: "space-between",
    paddingLeft: 10,
  },
  metaLabel: { fontFamily: "regular", fontSize: 14, color: "#818A92" },
  metaValue: { fontFamily: "semibold", fontSize: 14, color: "#202428", },
  fareCard: {
    minHeight: 43,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
    paddingHorizontal: 5,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#EDF0F1",
  },
  summaryItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  summaryDivider: { width: 1, height: 23, backgroundColor: "#E5E7EB" },
  summaryLabel: { fontFamily: "regular", fontSize: 14, color: "#4B5563" },
  summaryValue: {
    fontFamily: "bold",
    fontSize: 12,
    color: "#202428",
    marginTop: 3,
  },
  seatRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  availableSeat: { fontFamily: "bold", fontSize: 12, color: "#34A853" },
  passengerCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EDF0F1",
    borderRadius: 10,
    paddingHorizontal: 9,
    marginBottom: 8,
  },
  passengerRow: {
    minHeight: 49,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 12,
  },
  passengerDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E1E5E3",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#E8F5EC",
  },
  passengerInfo: { flex: 1, minWidth: 0 },
  passengerName: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
  },
  viewDetailsButton: {
    alignSelf: "flex-start",
    borderRadius: 8,
    backgroundColor: "#38A957",
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginTop: 3,
  },
  viewDetailsText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#FFFFFF",
  },
  requestPaymentButton: {
    width: 50,
    minHeight: 40,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#D8EEDC",
    backgroundColor: "#F8FCF8",
    alignItems: "center",
    justifyContent: "center",
  },
  requestPaymentText: {
    fontFamily: "semibold",
    fontSize: 12,
    lineHeight: 16,
    color: "#31A957",
    textAlign: "center",
  },
  messageButton: {
    width: 40,
    height: 40,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E4E9E6",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  noPassengers: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#818A92",
    textAlign: "center",
    paddingVertical: 18,
  },
  inProgressButton: {
    height: 42,
    borderRadius: 8,
    backgroundColor: "#31A957",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    marginBottom: 4,
  },
  inProgressButtonText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#FFFFFF",
  },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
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
    lineHeight: 19,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 7,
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

