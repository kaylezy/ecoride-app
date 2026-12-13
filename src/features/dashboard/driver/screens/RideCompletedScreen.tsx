import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function RideCompletedScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    destination?: string | string[];
    duration?: string | string[];
    passengers?: string | string[];
    farePerSeat?: string | string[];
    totalEarning?: string | string[];
  }>();

  const destination = firstParam(params.destination) || "—";
  const duration = firstParam(params.duration) || "—";
  const passengers = firstParam(params.passengers) || "—";
  const farePerSeat = firstParam(params.farePerSeat) || "—";
  const totalEarning = firstParam(params.totalEarning) || "—";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={18} color="#34A853" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.successIconOuter}>
            <View style={styles.successIconInner}>
              <Ionicons name="checkmark" size={44} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.title}>Ride Completed!</Text>
          <Text style={styles.subtitle}>
            Great job! You&apos;ve completed{"\n"}your trip
          </Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Trip Summary</Text>
            <SummaryRow label="Destination" value={destination} />
            <SummaryRow label="Duration" value={duration} />
            <SummaryRow label="Passengers" value={passengers} />
            <SummaryRow label="Fare per seat" value={farePerSeat} />
            <View style={styles.summaryDivider} />
            <Text style={styles.totalLabel}>Total Earning</Text>
            <Text style={styles.totalAmount}>{totalEarning}</Text>
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.viewEarningButton]}
            onPress={() => router.push("/earning-summary")}
            accessibilityRole="button"
          >
            <Text style={styles.viewEarningText}>View Earning</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.dashboardButton]}
            onPress={() => router.replace("/(driver-tabs)")}
            accessibilityRole="button"
          >
            <Text style={styles.dashboardText}>Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={styles.summaryValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 16 },
  header: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerSpacer: { width: 32, height: 32 },
  notificationButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 4,
    paddingVertical: 20,
    paddingBottom: 8,
  },
  successIconOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#31A957",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 17,
  },
  successIconInner: {
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: "#31A957",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "semibold",
    fontSize: 14,
    lineHeight: 15,
    color: "#717A83",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 34,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8ECEE",
    paddingHorizontal: 11,
    paddingVertical: 11,
    shadowColor: "#152B3C",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  summaryTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#202428",
    marginBottom: 7,
  },
  summaryRow: {
    minHeight: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: { fontFamily: "semibold", fontSize: 14, color: "#6B7280" },
  summaryValue: {
    flexShrink: 1,
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    textAlign: "right",
    marginLeft: 8,
  },
  summaryDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#D1D5DB",
    marginTop: 4,
    marginBottom: 7,
  },
  totalLabel: { fontFamily: "semibold", fontSize: 14, color: "#202428" },
  totalAmount: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#31A957",
    marginTop: 4,
  },
  actions: { flexDirection: "row", gap: 10, paddingVertical: 8 },
  actionButton: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  viewEarningButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#AEB6BB",
  },
  viewEarningText: { fontFamily: "semibold", fontSize: 14, color: "#6B7280" },
  dashboardButton: { backgroundColor: "#31A957" },
  dashboardText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
});
