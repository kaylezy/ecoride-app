import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { UpcomingRideItem } from "../types/upcomingRideTypes";

interface UpcomingRideCardProps {
  ride: UpcomingRideItem;
  onViewDetails?: (rideId: string) => void;
  onSeePassengers?: (rideId: string) => void;
}

export const UpcomingRideCard: React.FC<UpcomingRideCardProps> = ({
  ride,
  onViewDetails,
  onSeePassengers,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.expiredRow}>
          <Ionicons name="time-outline" size={14} color="#EA4335" />
          <Text style={styles.expiredText}>
            Expired time {ride.expiredTime}
          </Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{ride.status}</Text>
        </View>
      </View>

      <View style={styles.routeRow}>
        <View style={styles.indicatorColumn}>
          <View style={styles.originDot} />
          <View style={styles.dottedLine}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
          <View style={styles.destinationDot} />
        </View>

        <View style={styles.routeTextColumn}>
          <View style={styles.stopBlock}>
            <Text style={styles.stopArea}>{ride.fromArea}</Text>
            {ride.fromCity ? (
              <Text style={styles.stopCity}>{ride.fromCity}</Text>
            ) : null}
          </View>
          <View style={styles.stopBlock}>
            <Text style={styles.stopArea}>{ride.toArea}</Text>
            {ride.toCity ? (
              <Text style={styles.stopCity}>{ride.toCity}</Text>
            ) : null}
          </View>
        </View>
        
<View
          style={{
            alignItems: "flex-end",
            paddingHorizontal: 20,
            backgroundColor: "transparent",
            width: "60%",
          }}
        >
          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Seats</Text>
              <Text style={styles.metaValue}>{ride.seats}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Repeat Ride</Text>
              <Text style={styles.metaValue}>
                {ride.repeatRide ? "Yes" : "No"}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Est Time</Text>
              <Text style={styles.metaValue}>{ride.estTime}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Fare fee</Text>
              <Text style={styles.metaValue}>{ride.fareFee}</Text>
            </View>
          </View>
        </View>
        
      </View>
      

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => onViewDetails?.(ride.id)}
        >
          <Text style={styles.secondaryButtonText}>Ride Details</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => onSeePassengers?.(ride.id)}
        >
          <Text style={styles.primaryButtonText}>View Bookings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 16,
    marginTop: 14,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  expiredRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  expiredText: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#EA4335",
  },
  statusBadge: {
    backgroundColor: "#E8F5E9",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  statusText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#34A853",
  },
  routeRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  indicatorColumn: {
    width: 18,
    alignItems: "center",
    marginRight: 12,
    paddingTop: 4,
  },
  originDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#EA4335",
  },
  dottedLine: {
    marginVertical: 4,
    alignItems: "center",
    gap: 3,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#D1D5DB",
  },
  destinationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#34A853",
  },
  routeTextColumn: {
    flex: 1,
    justifyContent: "space-between",
    gap: 14,
  },
  stopBlock: {},
  stopArea: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
  },
  stopCity: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  metaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  metaItem: {
    width: "50%",
    marginBottom: 10,
  },
  metaLabel: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 2,
  },
  metaValue: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#34A853",
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#34A853",
  },
  primaryButton: {
    flex: 1,
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#34A853",
  },
  primaryButtonText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#FFFFFF",
  },
});
