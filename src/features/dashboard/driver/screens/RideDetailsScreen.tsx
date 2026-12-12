import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RideDetailsActionFooter } from "../components/ride-details-action-footer";
import { RideDetailsConfirmationCard } from "../components/ride-details-confirmation-card";
import { RideDetailsFareCard } from "../components/ride-details-fare-card";
import { RideDetailsHeader } from "../components/ride-details-header";
import { RideDetailsPassengersCard } from "../components/ride-details-passengers-card";
import { RideDetailsRouteCard } from "../components/ride-details-route-card";
import { RideDetailsTripInfo } from "../components/ride-details-trip-info";
import { getUpcomingRides } from "../data/upcomingRides";

export default function RideDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const rideId = Array.isArray(id) ? id[0] : id;
  const ride = useMemo(
    () => getUpcomingRides().find((item) => item.id === rideId),
    [rideId],
  );

  if (!ride) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
        <RideDetailsHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Ride details unavailable</Text>
          <Text style={styles.notFoundMessage}>
            This ride could not be found. Return to upcoming rides and try again.
          </Text>
          <TouchableOpacity
            style={styles.backToRidesButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backToRidesText}>Back to rides</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const farePerSeat = Number(ride.fareFee.replace(/[^0-9]/g, ""));
  const estimatedEarning = `₦ ${(
    farePerSeat * ride.seats
  ).toLocaleString("en-NG")}`;

  const handleStartRide = () => {
    Alert.alert("Start ride", "Ride start is not available yet.");
  };

  const handleCancelRide = () => {
    router.push({
      pathname: "/cancel-ride",
      params: { rideId: ride.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <RideDetailsHeader
          onBack={() => router.back()}
          onNotifications={() => router.push("/notifications")}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <RideDetailsConfirmationCard ride={ride} />
          <RideDetailsRouteCard ride={ride} />
          <RideDetailsFareCard
            farePerSeat={ride.fareFee}
            estimatedEarning={estimatedEarning}
            availableSeats={ride.availableSeats}
          />
          <RideDetailsPassengersCard passengers={ride.passengers} />
          <RideDetailsTripInfo
            ride={ride}
            estimatedEarning={estimatedEarning}
          />
        </ScrollView>
        <RideDetailsActionFooter
          onStartRide={handleStartRide}
          onCancelRide={handleCancelRide}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  container: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingBottom: 8 },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  notFoundTitle: {
    fontFamily: "bold",
    fontSize: 17,
    color: "#111827",
    textAlign: "center",
  },
  notFoundMessage: {
    fontFamily: "regular",
    fontSize: 13,
    lineHeight: 20,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
  },
  backToRidesButton: {
    backgroundColor: "#34A853",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 18,
  },
  backToRidesText: {
    fontFamily: "semibold",
    fontSize: 13,
    color: "#FFFFFF",
  },
});
