import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RIDES = [
  {
    id: "1",
    date: "Today, 7:30 AM",
    from: "Lekki Phase 1",
    to: "Victoria Island",
    passengers: 3,
    fare: "₦4,800",
  },
  {
    id: "2",
    date: "Yesterday, 10:32 AM",
    from: "Lekki Phase 1",
    to: "Victoria Island",
    passengers: 4,
    fare: "₦3,600",
  },
];

export default function RideHistoryScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/(driver-tabs)" as any)}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ride History</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {RIDES.map((ride) => (
          <View key={ride.id} style={styles.rideCard}>
            <View style={styles.routeRow}>
              <View style={styles.routeIndicator}>
                <View style={styles.redDot} />
                <View style={styles.routeLine} />
                <View style={styles.greenDot} />
              </View>
              <View style={styles.routeText}>
                <View>
                  <Text style={styles.routeTitle}>{ride.from}</Text>
                  <Text style={styles.routeCity}>Lagos</Text>
                </View>
                <View>
                  <Text style={styles.routeTitle}>{ride.to}</Text>
                  <Text style={styles.routeCity}>Lagos</Text>
                </View>
              </View>
              <View style={styles.rideMeta}>
                <Text style={styles.completedText}>Completed</Text>
                <Text style={styles.rideFare}>{ride.fare}</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.rideDate}>{ride.date}</Text>
              <Text style={styles.passengerCount}>
                {ride.passengers} passengers
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  header: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontFamily: "bold", fontSize: 17, color: "#111827" },
  headerSpacer: { width: 38 },
  container: { paddingHorizontal: 16, paddingBottom: 28 },
  rideCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  routeRow: { flexDirection: "row", minHeight: 78 },
  routeIndicator: { width: 14, alignItems: "center", paddingTop: 5 },
  redDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#EA4335" },
  routeLine: { width: 1, height: 34, backgroundColor: "#D1D5DB", marginVertical: 3 },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#34A853" },
  routeText: { flex: 1, justifyContent: "space-between", paddingBottom: 6 },
  routeTitle: { fontFamily: "semibold", fontSize: 13, color: "#111827" },
  routeCity: { fontFamily: "regular", fontSize: 10, color: "#9CA3AF" },
  rideMeta: { alignItems: "flex-end", justifyContent: "space-between" },
  completedText: {
    fontFamily: "semibold",
    fontSize: 9,
    color: "#34A853",
    backgroundColor: "#EAF6ED",
    borderRadius: 10,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  rideFare: { fontFamily: "bold", fontSize: 13, color: "#111827" },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: "#F0F1F2",
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rideDate: { fontFamily: "regular", fontSize: 10, color: "#6B7280" },
  passengerCount: { fontFamily: "regular", fontSize: 10, color: "#6B7280" },
});
