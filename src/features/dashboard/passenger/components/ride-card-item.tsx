import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface RideItemData {
  id: string;
  driverName: string;
  avatarUrl: string;
  time: string;
  origin: string;
  destination: string;
  price: string;
  seatsLeft: number;
}

interface RideCardItemProps {
  ride: RideItemData;
  onJoin: (rideId: string) => void;
}

export const RideCardItem: React.FC<RideCardItemProps> = ({ ride, onJoin }) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.driverInfo}>
          <Image source={{ uri: ride.avatarUrl }} style={styles.avatar} />
          <View style={styles.textContainer}>
            <Text style={styles.driverName}>{ride.driverName}</Text>
            <Text style={styles.routeText}>
              {ride.origin} {"\u2192"} {ride.destination}
            </Text>
          </View>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.timeText}>{ride.time}</Text>
          <Text style={styles.priceText}>₦{ride.price}</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.seatsText}>{ride.seatsLeft} seats left</Text>
        <TouchableOpacity
          style={styles.joinButton}
          activeOpacity={0.8}
          onPress={() => onJoin(ride.id)}
        >
          <Text style={styles.joinButtonText}>Join</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  driverInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 12,
    backgroundColor: "#E5E7EB",
  },
  textContainer: {
    flex: 1,
  },
  driverName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  routeText: {
    fontSize: 13,
    color: "#6B7280",
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  timeText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 4,
  },
  priceText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#34A853",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  seatsText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#34A853",
  },
  joinButton: {
    backgroundColor: "#EBFBEE",
    paddingVertical: 8,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  joinButtonText: {
    color: "#34A853",
    fontSize: 14,
    fontWeight: "600",
  },
});