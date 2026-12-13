import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DAILY_EARNINGS = [
  { day: "Mon", amount: 2200 },
  { day: "Tue", amount: 4300 },
  { day: "Wed", amount: 3400 },
  { day: "Thu", amount: 6800 },
  { day: "Fri", amount: 4400 },
  { day: "Sat", amount: 5200 },
  { day: "Sun", amount: 2200 },
];

const EARNING_BREAKDOWN = [
  { label: "Base Fare", amount: "₦19,500.00" },
  { label: "Booking Fee", amount: "₦7,850.00" },
  { label: "Tip", amount: "₦1,700.00" },
  { label: "Promotion", amount: "₦500.00" },
];

const MAX_CHART_AMOUNT = 9000;
const BALANCE = "₦ 27,850.00";

export default function EarningSummaryScreen() {
  const router = useRouter();

  const showWalletNotice = (action: string) => {
    Alert.alert(action, "This feature will be available soon.");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={21} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Earning Summary</Text>
          <TouchableOpacity
            style={styles.headerButton}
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
          <View style={styles.walletCard}>
            <Text style={styles.walletLabel}>Wallet balance</Text>
            <Text style={styles.walletBalance}>{BALANCE}</Text>
            <View style={styles.walletActions}>
              <TouchableOpacity
                style={[styles.walletAction, styles.withdrawButton]}
                onPress={() => showWalletNotice("Withdraw")}
                accessibilityRole="button"
              >
                <Text style={styles.withdrawText}>Withdraw</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.walletAction, styles.addMoneyButton]}
                onPress={() => showWalletNotice("Add Money")}
                accessibilityRole="button"
              >
                <Text style={styles.addMoneyText}>Add Money</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.todayCard}>
            <Text style={styles.cardLabel}>Total Earning for Today</Text>
            <Text style={styles.todayAmount}>₦ 4,700.00</Text>
          </View>

          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Earning Overview</Text>
            <View style={styles.chart}>
              <View style={styles.yAxis}>
                {["₦9k", "₦6k", "₦3k", "₦0"].map((label) => (
                  <Text key={label} style={styles.axisLabel}>
                    {label}
                  </Text>
                ))}
              </View>
              <View style={styles.plot}>
                {[0, 1, 2, 3].map((line) => (
                  <View
                    key={line}
                    style={[styles.gridLine, { top: `${line * 33.333}%` }]}
                  />
                ))}
                <View style={styles.bars}>
                  {DAILY_EARNINGS.map((entry) => (
                    <View key={entry.day} style={styles.barColumn}>
                      <View
                        style={[
                          styles.bar,
                          {
                            height: `${(entry.amount / MAX_CHART_AMOUNT) * 100}%`,
                          },
                          entry.day === "Thu" && styles.highlightedBar,
                        ]}
                      />
                      <Text style={styles.dayLabel}>{entry.day}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </View>

          <View style={styles.breakdownSection}>
            <Text style={styles.breakdownTitle}>Earning Breakdown</Text>
            {EARNING_BREAKDOWN.map((item) => (
              <View key={item.label} style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>{item.label}</Text>
                <Text style={styles.breakdownAmount}>{item.amount}</Text>
              </View>
            ))}
            <View style={[styles.breakdownRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>₦29,550.00</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1 },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  headerButton: {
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
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 10 },
  walletCard: {
    backgroundColor: "#34A853",
    borderRadius: 10,
    paddingHorizontal: 17,
    paddingVertical: 20,
    marginBottom: 12,
    shadowColor: "#152B3C",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  walletLabel: { fontFamily: "bold", fontSize: 14, color: "#FFFFFF" },
  walletBalance: {
    fontFamily: "bold",
    fontSize: 30,
    color: "#FFFFFF",
    marginTop: 3,
    marginBottom: 5,
  },
  walletActions: { flexDirection: "row", gap: 12, marginTop: 5   },
  walletAction: {
    flex: 1,
    height: 33,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  withdrawButton: { backgroundColor: "#19C653" },
  addMoneyButton: { backgroundColor: "#FFFFFF" },
  withdrawText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  addMoneyText: { fontFamily: "semibold", fontSize: 14, color: "#34A853" },
  todayCard: {
    minHeight: 68,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 11,
  },
  cardLabel: { fontFamily: "bold", fontSize: 14, color: "#6B7280" },
  todayAmount: {
    fontFamily: "bold",
    fontSize: 20,
    color: "#34A853",
    marginTop: 1,
  },
  chartCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingTop: 10,
    paddingBottom: 7,
    marginBottom: 12,
  },
  chartTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginBottom: 7,
  },
  chart: { height: 140, flexDirection: "row" },
  yAxis: {
    width: 36,
    justifyContent: "space-between",
    paddingBottom: 22,
  },
  axisLabel: { fontFamily: "semibold", fontSize: 12, color: "#6B7280" },
  plot: { flex: 1, position: "relative" },
  gridLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#EEF0F1",
  },
  bars: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
  },
  barColumn: {
    height: "100%",
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  bar: {
    width: "62%",
    minHeight: 3,
    backgroundColor: "#B8DFC4",
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  highlightedBar: { backgroundColor: "#34A853" },
  dayLabel: {
    height: 19,
    paddingTop: 3,
    fontFamily: "semibold",
    fontSize: 12,
    color: "#6B7280",
  },
  breakdownSection: { paddingTop: 1 },
  breakdownTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginBottom: 5,
  },
  breakdownRow: {
    minHeight: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  breakdownLabel: { fontFamily: "semibold", fontSize: 12, color: "#7B8491" },
  breakdownAmount: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  totalRow: { marginTop: 3 },
  totalLabel: { fontFamily: "semibold", fontSize: 14, color: "#111827" },
  totalAmount: { fontFamily: "bold", fontSize: 14, color: "#34A853" },
});
