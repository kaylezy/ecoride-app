import { StyleSheet, Text, View } from "react-native";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

interface RideDetailsTripInfoProps {
  ride: UpcomingRideItem;
  estimatedEarning: string;
}

export function RideDetailsTripInfo({
  ride,
  estimatedEarning,
}: RideDetailsTripInfoProps) {
  const rows = [
    ["Fare per Seat", ride.fareFee],
    ["Total earning", estimatedEarning],
    ["Vehicle", "Toyota Corolla (ABC 123 XY)"],
    ["Repeat Ride", ride.repeatRide ? "Yes" : "No"],
    ["Payment", "Online"],
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Trip Info</Text>
      {rows.map(([label, value]) => (
        <View style={styles.row} key={label}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 11,
    borderWidth: 1,
    borderColor: "#EDF0F1",
    marginBottom: 8,
  },
  title: { fontFamily: "bold", fontSize: 14, color: "#111827", marginBottom: 6 },
  row: {
    minHeight: 19,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: { fontFamily: "regular", fontSize: 12, color: "#44484f" },
  value: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#111827",
    textAlign: "right",
  },
});
