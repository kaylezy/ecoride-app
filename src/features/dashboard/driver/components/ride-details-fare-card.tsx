import { Image, StyleSheet, Text, View } from "react-native";

interface RideDetailsFareCardProps {
  farePerSeat: string;
  estimatedEarning: string;
  availableSeats: number;
}

export function RideDetailsFareCard({
  farePerSeat,
  estimatedEarning,
  availableSeats,
}: RideDetailsFareCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.item}>
        <Text style={styles.label}>Offer per Seat</Text>
        <Text style={styles.value}>{farePerSeat}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text style={styles.label}>Est Earning</Text>
        <Text style={styles.value}>{estimatedEarning}</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text style={styles.label}>Available Seat</Text>
        <View style={styles.availableValueRow}>
          <Image
            source={require("../../../../../assets/images/chair.png")}
            style={{ width: 18, height: 18 }}
            resizeMode="contain"
          />
          <Text style={styles.availableValue}>{availableSeats}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 11,
    paddingHorizontal: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EDF0F1",
  },
  item: { flex: 1, alignItems: "center" },
  divider: { width: 1, height: 25, backgroundColor: "#E5E7EB" },
  label: { fontFamily: "regular", fontSize: 12, color: "#4B5563" },
  value: { fontFamily: "bold", fontSize: 12, color: "#111827", marginTop: 3 },
  availableValueRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 3,
  },
  availableValue: {
    fontFamily: "bold",
    fontSize: 12,
    color: "#34A853",
  },
});
