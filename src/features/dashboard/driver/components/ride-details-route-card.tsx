import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

interface RideDetailsRouteCardProps {
  ride: UpcomingRideItem;
}

export function RideDetailsRouteCard({ ride }: RideDetailsRouteCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.rideIdRow}>
        <Text style={styles.rideIdLabel}>Ride ID</Text>
        <View style={styles.rideIdValueRow}>
          <Text style={styles.rideIdValue}>ID: {ride.id.padStart(8, "0")}</Text>
          <Ionicons name="copy-outline" size={13} color="#34A853" />
        </View>
      </View>
      <View style={styles.detailsRow}>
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
            <Text style={styles.metaValue}>{ride.distance}</Text>
          </View>
          <View>
            <Text style={styles.metaLabel}>Est Duration</Text>
            <Text style={styles.metaValue}>{ride.estTime}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 9,
    borderWidth: 1,
    borderColor: "#EDF0F1",
  },
  rideIdRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  rideIdLabel: { fontFamily: "medium", fontSize: 12, color: "#374151" },
  rideIdValueRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  rideIdValue: { fontFamily: "semibold", fontSize: 10, color: "#34A853" },
  detailsRow: { flexDirection: "row", minHeight: 67 },
  routeColumn: {
    flex: 1,
    flexDirection: "row",
    borderRightWidth: 1,
    borderRightColor: "#E5E7EB",
  },
  routeIndicator: { width: 14, alignItems: "center", paddingTop: 4 },
  pickupDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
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
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#34A853",
  },
  stops: { flex: 1, justifyContent: "space-between", paddingLeft: 6 },
  stopLabel: { fontFamily: "regular", fontSize: 12, color: "#6B7280" },
  stopValue: { fontFamily: "semibold", fontSize: 12, color: "#111827" },
  metaColumn: {
    width: "43%",
    justifyContent: "space-between",
    paddingLeft: 14,
  },
  metaLabel: { fontFamily: "regular", fontSize: 12, color: "#6B7280" },
  metaValue: { fontFamily: "semibold", fontSize: 12, color: "#111827" },
});
