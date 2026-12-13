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
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getUpcomingRides, loadCreatedUpcomingRides } from "../data/upcomingRides";
import {
  UpcomingRideItem,
  UpcomingRidePassenger,
} from "../types/upcomingRideTypes";

type ReportReason = "No payment" | "Change of plans" | "Other";

const REPORT_REASONS: ReportReason[] = [
  "No payment",
  "Change of plans",
  "Other",
];

export default function ReportPassengerScreen() {
  const router = useRouter();
  const { rideId, passengerId } = useLocalSearchParams<{
    rideId?: string | string[];
    passengerId?: string | string[];
  }>();
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const selectedPassengerId = Array.isArray(passengerId)
    ? passengerId[0]
    : passengerId;
  const [ride, setRide] = useState<UpcomingRideItem | null>(null);
  const [passenger, setPassenger] =
    useState<UpcomingRidePassenger | null>(null);
  const [loading, setLoading] = useState(true);
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState("");

  useFocusEffect(
    useCallback(() => {
      let isCurrent = true;

      const loadPassenger = async () => {
        setLoading(true);
        try {
          await loadCreatedUpcomingRides();
          const currentRide =
            getUpcomingRides().find((item) => item.id === selectedRideId) ??
            null;
          const currentPassenger =
            currentRide?.passengers.find(
              (item) => item.id === selectedPassengerId,
            ) ?? null;

          if (isCurrent) {
            setRide(currentRide);
            setPassenger(currentPassenger);
          }
        } catch (error) {
          console.error("[ReportPassengerScreen] Failed to load passenger:", error);
          if (isCurrent) {
            setRide(null);
            setPassenger(null);
            Alert.alert(
              "Passenger unavailable",
              "Passenger details could not be loaded. Please try again.",
            );
          }
        } finally {
          if (isCurrent) setLoading(false);
        }
      };

      loadPassenger();
      return () => {
        isCurrent = false;
      };
    }, [selectedPassengerId, selectedRideId]),
  );

  const contactPassenger = async (method: "call" | "message") => {
    if (!passenger?.phoneNumber) {
      Alert.alert(
        "Contact unavailable",
        "This passenger has not added a phone number.",
      );
      return;
    }

    try {
      await Linking.openURL(
        `${method === "call" ? "tel" : "sms"}:${passenger.phoneNumber}`,
      );
    } catch (error) {
      console.error("[ReportPassengerScreen] Failed to contact passenger:", error);
      Alert.alert("Unable to contact passenger", "Please try again later.");
    }
  };

  const submitReport = () => {
    if (!reason) {
      Alert.alert("Select a reason", "Choose a reason for reporting this passenger.");
      return;
    }

    Alert.alert(
      "Report not submitted",
      "Passenger reporting is not connected to the backend yet.",
    );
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

  if (!ride || !passenger) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <PageHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Passenger unavailable</Text>
          <Text style={styles.emptyMessage}>
            Passenger and trip details could not be found.
          </Text>
          <TouchableOpacity
            style={styles.goBackButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.goBackText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <PageHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.warningCard}>
            <View style={styles.warningTextBlock}>
              <Text style={styles.warningText}>
                Are you sure you want{"\n"}to report this passenger?
              </Text>
              <Text style={styles.warningDescription}>
                This action cannot be undone
              </Text>
            </View>
            <Ionicons name="warning-outline" size={22} color="#FF3434" />
          </View>

          <View style={styles.passengerCard}>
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
                onPress={() => void contactPassenger("call")}
                accessibilityRole="button"
                accessibilityLabel={`Call ${passenger.name}`}
              >
                <Ionicons name="call" size={20} color="#34A853" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.contactButton}
                onPress={() => void contactPassenger("message")}
                accessibilityRole="button"
                accessibilityLabel={`Message ${passenger.name}`}
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color="#34A853"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.routeCard}>
            <View style={styles.locationRow}>
              <View style={styles.markerColumn}>
                <View style={styles.fromMarker} />
                <View style={styles.markerLine} />
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>From</Text>
                <Text style={styles.locationValue}>
                  {ride.fromArea}, {ride.fromCity}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
            </View>
            <View style={styles.locationRow}>
              <View style={styles.markerColumn}>
                <View style={styles.toMarker}>
                  <Ionicons name="location" size={14} color="#F04452" />
                </View>
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>To</Text>
                <Text style={styles.locationValue}>
                  {ride.toArea}, {ride.toCity}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={17} color="#9CA3AF" />
            </View>
            <View style={styles.tripStats}>
              <View style={styles.statCard}>
                <Ionicons name="people" size={14} color="#111827" />
                <Text style={styles.statValue}>1 seat</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{ride.fareFee}</Text>
                <Text style={styles.statCaption}>Fare/Seat</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{passenger.pickupTime}</Text>
                <Text style={styles.statCaption}>{ride.departureDate}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.reasonTitle}>Reason for report</Text>
          <View style={styles.reasonList}>
            {REPORT_REASONS.map((item) => {
              const isSelected = reason === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={styles.reasonOption}
                  onPress={() => setReason(item)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                >
                  <View
                    style={[
                      styles.radio,
                      isSelected && styles.selectedRadio,
                    ]}
                  >
                    {isSelected && <View style={styles.radioCenter} />}
                  </View>
                  <Text style={styles.reasonLabel}>{item}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.detailsLabel}>Additional details (optional)</Text>
          <TextInput
            value={details}
            onChangeText={setDetails}
            style={styles.detailsInput}
            multiline
            textAlignVertical="top"
            accessibilityLabel="Additional report details"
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
            style={[styles.footerButton, styles.submitButton]}
            onPress={submitReport}
            accessibilityRole="button"
          >
            <Text style={styles.submitButtonText}>Submit report</Text>
          </TouchableOpacity>
        </View>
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
      <Text style={styles.headerTitle}>Report Passenger</Text>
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
  content: { paddingTop: 4, paddingBottom: 8 },
  warningCard: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9ECEA",
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginBottom: 10,
  },
  warningTextBlock: { flex: 1 },
  warningText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#EF2929",
  },
  warningDescription: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#828A91",
    marginTop: 4,
  },
  passengerCard: {
    minHeight: 80,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    paddingHorizontal: 10,
    marginBottom: 9,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 17,
    backgroundColor: "#EAF4EC",
  },
  passengerInfo: { flex: 1, minWidth: 0, marginLeft: 8 },
  passengerName: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
  },
  profileButton: {
    alignSelf: "flex-start",
    backgroundColor: "#38A957",
    borderRadius: 7,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginTop: 3,
  },
  profileButtonText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  contactActions: { flexDirection: "row", gap: 7 },
  contactButton: {
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  routeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    paddingHorizontal: 9,
    paddingTop: 4,
    paddingBottom: 8,
    marginBottom: 16,
  },
  locationRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },
  markerColumn: {
    width: 22,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  fromMarker: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#32AA58",
    backgroundColor: "#FFFFFF",
  },
  markerLine: {
    position: "absolute",
    top: 31,
    height: 20,
    width: 1,
    backgroundColor: "#D1D5DB",
  },
  toMarker: { width: 16, height: 18, alignItems: "center", justifyContent: "center" },
  locationInfo: { flex: 1 },
  locationLabel: { fontFamily: "semibold", fontSize: 14, color: "#202428" },
  locationValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#88919A",
    marginTop: 2,
  },
  tripStats: { flexDirection: "row", gap: 6, marginTop: 7 },
  statCard: {
    flex: 1,
    minHeight: 29,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  statValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
    textAlign: "center",
  },
  statCaption: { fontFamily: "semibold", fontSize: 12, color: "#8A929A" },
  reasonTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
    marginBottom: 3,
  },
  reasonList: { marginBottom: 5 },
  reasonOption: {
    minHeight: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  radio: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#C9CFD3",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedRadio: { borderColor: "#F02D31" },
  radioCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F02D31",
  },
  reasonLabel: { fontFamily: "semibold", fontSize: 14, color: "#3E454B" },
  detailsLabel: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#3E454B",
    marginBottom: 4,
    marginTop: 6,
  },
  detailsInput: {
    minHeight: 66,
    borderWidth: 1,
    borderColor: "#DDE2E5",
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontFamily: "regular",
    fontSize: 14,
    color: "#202428",
  },
  footer: { flexDirection: "row", gap: 10, paddingVertical: 8 },
  footerButton: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  backButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D0D5D8",
  },
  backButtonText: { fontFamily: "semibold", fontSize: 14, color: "#6B7280" },
  submitButton: { backgroundColor: "#F02D37" },
  submitButtonText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  emptyTitle: { fontFamily: "semibold", fontSize: 15, color: "#202428" },
  emptyMessage: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 5,
  },
  goBackButton: {
    borderRadius: 8,
    backgroundColor: "#34A853",
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 14,
  },
  goBackText: { fontFamily: "semibold", fontSize: 12, color: "#FFFFFF" },
});
