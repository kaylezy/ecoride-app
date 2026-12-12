import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RideRequest, RideRequestStatus } from "../types/rideRequestTypes";

interface RideBookingCardProps {
  request: RideRequest;
  onChangeStatus: (request: RideRequest, status: RideRequestStatus) => void;
  onViewDetails: (requestId: string) => void;
  disabled?: boolean;
}

export function RideBookingCard({
  request,
  onChangeStatus,
  onViewDetails,
  disabled = false,
}: RideBookingCardProps) {
  const isPending = request.status === "pending";

  return (
    <View style={styles.card}>
      <View style={styles.expiryRow}>
        <View />
        <Text style={styles.expiryText}>
          Expiring time{" "}
          <Ionicons name="time-outline" size={10} color="#F04452" /> 05:54
        </Text>
      </View>

      <View style={styles.passengerRow}>
        <Image
          source={
            request.avatar
              ? { uri: request.avatar }
              : require("../../../../../assets/images/passenger.png")
          }
          style={styles.avatar}
        />
        <View style={styles.passengerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.passengerName}>{request.passengerName}</Text>
            <Ionicons name="star" size={11} color="#F5B700" />
            <Text style={styles.rating}>{request.rating.toFixed(1)}</Text>
          </View>
        </View>
        {isPending ? (
          <TouchableOpacity
            style={styles.viewDetailsButton}
            onPress={() => onViewDetails(request.id)}
            accessibilityRole="button"
            accessibilityLabel={`View ${request.passengerName}'s booking details`}
          >
            <Text style={styles.viewDetailsText}>View details</Text>
          </TouchableOpacity>
        ) : (
          <View
            style={[
              styles.statusBadge,
              request.status === "confirmed"
                ? styles.confirmedBadge
                : styles.declinedBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                request.status === "declined" && styles.declinedText,
              ]}
            >
              {request.status}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.detailsGrid}>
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
              <Text style={styles.stopName}>{request.pickup}</Text>
              <Text style={styles.city}>Lagos</Text>
            </View>
            <View>
              <Text style={styles.stopName}>{request.destination}</Text>
              <Text style={styles.city}>Lagos</Text>
            </View>
          </View>
        </View>
        <View style={styles.metaColumn}>
          <View>
            <Text style={styles.metaLabel}>Passenger</Text>
            <Text style={styles.metaValue}>{request.passengerCount}</Text>
          </View>
          <View>
            <Text style={styles.metaLabel}>Est Time</Text>
            <Text style={styles.metaValue}>{request.estTime}</Text>
          </View>
        </View>
        <View style={styles.metaColumn}>
          <View>
            <Text style={styles.metaLabel}>Repeat Ride</Text>
            <Text style={styles.metaValue}>
              {request.repeatRide ? "Yes" : "No"}
            </Text>
          </View>
          <View>
            <Text style={styles.metaLabel}>Fare fee</Text>
            <Text style={styles.metaValue}>{request.fare}</Text>
          </View>
        </View>
      </View>

      <View style={styles.departureRow}>
        <Text style={styles.departureText}>{request.departureDate}</Text>
        <Text style={styles.departureText}>{request.departureTime}</Text>
      </View>

      {isPending && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.declineButton]}
            onPress={() => onChangeStatus(request, "declined")}
            disabled={disabled}
            accessibilityRole="button"
          >
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.acceptButton]}
            onPress={() => onChangeStatus(request, "confirmed")}
            disabled={disabled}
            accessibilityRole="button"
          >
            <Text style={styles.acceptText}>Accept</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    padding: 11,
    marginBottom: 13,
    shadowColor: "#152B3C",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  expiryRow: {
    height: 18,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  expiryText: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#F04452",
  },
  passengerRow: {
    minHeight: 45,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#EAF4EC",
  },
  passengerInfo: { flex: 1, marginLeft: 8 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  passengerName: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
  },
  rating: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  viewDetailsButton: {
    borderRadius: 10,
    backgroundColor: "#34A853",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewDetailsText: { fontFamily: "medium", fontSize: 14, color: "#FFFFFF" },
  statusBadge: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 },
  confirmedBadge: { backgroundColor: "#E8F5EC" },
  declinedBadge: { backgroundColor: "#FFF0F1" },
  statusText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#34A853",
    textTransform: "capitalize",
  },
  declinedText: { color: "#F04452" },
  detailsGrid: {
    flexDirection: "row",
    minHeight: 72,
    paddingTop: 2,
  },
  routeColumn: { flex: 1.4, flexDirection: "row" },
  routeIndicator: { width: 12, alignItems: "center", paddingTop: 2 },
  pickupDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F04452",
  },
  routeLine: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  routeDash: { width: 2, height: 3, backgroundColor: "#34A853" },
  dropoffDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#34A853",
  },
  stops: { flex: 1, justifyContent: "space-between", paddingLeft: 5 },
  stopName: { fontFamily: "medium", fontSize: 14, color: "#374151" },
  city: { fontFamily: "regular", fontSize: 12, color: "#9CA3AF" },
  metaColumn: {
    flex: 0.8,
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaLabel: { fontFamily: "regular", fontSize: 12, color: "#9CA3AF" },
  metaValue: { fontFamily: "semibold", fontSize: 14, color: "#374151" },
  departureRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  departureText: { fontFamily: "regular", fontSize: 8, color: "#9CA3AF" },
  actions: { flexDirection: "row", gap: 10, marginTop: 9 },
  actionButton: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  declineButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF7A84",
  },
  acceptButton: { backgroundColor: "#34A853" },
  declineText: { fontFamily: "medium", fontSize: 14, color: "#F04452" },
  acceptText: { fontFamily: "medium", fontSize: 14, color: "#FFFFFF" },
});
