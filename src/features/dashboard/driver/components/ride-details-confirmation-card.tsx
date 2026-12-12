import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

interface RideDetailsConfirmationCardProps {
  ride: UpcomingRideItem;
}

export function RideDetailsConfirmationCard({
  ride,
}: RideDetailsConfirmationCardProps) {
  const isConfirmed = ride.status === "Confirmed";

  return (
    <View style={styles.card}>
      <View style={styles.statusIcon}>
        <Ionicons
          name={isConfirmed ? "time" : "time-outline"}
          size={26}
          color="#34A853"
        />
      </View>
      <View style={styles.dateDetails}>
        <Text style={styles.confirmationText}>
          This ride is {isConfirmed ? "confirmed" : ride.status.toLowerCase()}
        </Text>
        <Text style={styles.date}>{ride.departureDate}</Text>
        <Text style={styles.time}>{ride.departureTime}</Text>
      </View>
      <View style={styles.seatDetails}>
        <Text style={styles.seatText}>{ride.passengersBooked} Seat Booked</Text>
        <Text style={styles.availableText}>
          {ride.availableSeats} Seat Available
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5EC",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginBottom: 20,
  },
  statusIcon: {
    width: 46,
    height: 46,
    borderRadius: 20,
    backgroundColor: "#CDEBD5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  dateDetails: { flex: 1 },
  confirmationText: {
    fontFamily: "medium",
    fontSize: 16,
    color: "#34A853",
  },
  date: { fontFamily: "regular", fontSize: 12, color: "#6B7280", marginTop: 2 },
  time: { fontFamily: "bold", fontSize: 12, color: "#111827", marginTop: 1 },
  seatDetails: {
    borderLeftWidth: 2,
    borderLeftColor: "#C7E4CE",
    paddingLeft: 20,
    alignItems: "flex-end",
  },
  seatText: { fontFamily: "regular", fontSize: 12, color: "#4B5563" },
  availableText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#34A853",
    marginTop: 4,
  },
});
