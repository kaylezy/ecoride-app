import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RideRequest } from "../types/rideRequestTypes";

interface NewRideRequestCardProps {
  request: RideRequest;
  onPress: (request: RideRequest) => void;
}

export const NewRideRequestCard: React.FC<NewRideRequestCardProps> = ({
  request,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress(request)}
    >
      <View style={styles.avatar}>
        <Ionicons name="person" size={20} color="#34A853" />
      </View>

      <View style={styles.details}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{request.passengerName}</Text>
          <Ionicons name="star" size={12} color="#F59E0B" />
          <Text style={styles.rating}>{request.rating.toFixed(1)}</Text>
        </View>
        <Text style={styles.route} numberOfLines={1}>
          {request.pickup} → {request.destination}
        </Text>
        <Text style={styles.location}>{request.passengerLocation}</Text>
      </View>

      <View style={styles.rightColumn}>
        <Text style={styles.fare}>{request.fare}</Text>
        <View style={styles.detailsPill}>
          <Text style={styles.detailsText}>Details</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  details: { flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  name: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  rating: { fontFamily: "medium", fontSize: 12, color: "#111827" },
  route: { fontFamily: "medium", fontSize: 12, color: "#374151", marginTop: 3 },
  location: {
    fontFamily: "regular",
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
  },
  rightColumn: { alignItems: "flex-end", marginLeft: 8 },
  fare: { fontFamily: "bold", fontSize: 14, color: "#111827", marginBottom: 8 },
  detailsPill: {
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  detailsText: { fontFamily: "semibold", fontSize: 11, color: "#34A853" },
});
