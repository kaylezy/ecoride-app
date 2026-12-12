import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { UpcomingRidePassenger } from "../types/upcomingRideTypes";

interface RideDetailsPassengersCardProps {
  passengers: UpcomingRidePassenger[];
}

export function RideDetailsPassengersCard({
  passengers,
}: RideDetailsPassengersCardProps) {
  return (
    <View style={styles.card}>
      {passengers.map((passenger, index) => (
        <View
          key={passenger.id}
          style={[
            styles.passengerRow,
            index < passengers.length - 1 && styles.passengerDivider,
          ]}
        >
          <Image
            source={
              passenger.avatar
                ? { uri: passenger.avatar }
                : require("../../../../../assets/images/passenger.png")
            }
            style={styles.avatar}
          />
          <View style={styles.passengerInfo}>
            <Text style={styles.name}>{passenger.name}</Text>
            <Text style={styles.pickupTime}>
              Pick Up: {passenger.pickupTime}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() =>
              Alert.alert(
                "Call passenger",
                passenger.phoneNumber ??
                  "Passenger phone number is unavailable.",
              )
            }
            accessibilityRole="button"
            accessibilityLabel={`Call ${passenger.name}`}
          >
            <Ionicons name="call" size={16} color="#34A853" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() =>
              Alert.alert(
                "Message passenger",
                "Messaging will be available soon.",
              )
            }
            accessibilityRole="button"
            accessibilityLabel={`Message ${passenger.name}`}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={16}
              color="#34A853"
            />
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EDF0F1",
  },
  passengerRow: {
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  passengerDivider: { borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F5EC",
  },
  passengerInfo: { flex: 1, marginLeft: 8 },
  name: { fontFamily: "semibold", fontSize: 12, color: "#111827" },
  pickupTime: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#4B5563",
    marginTop: 2,
  },
  contactButton: {
    width: 35,
    height: 35,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEF0F1",
    marginLeft: 7,
    elevation: 1,
  },
});
