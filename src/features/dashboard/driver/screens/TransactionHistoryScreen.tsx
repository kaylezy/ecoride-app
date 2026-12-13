import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import type { ComponentProps } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

type TransactionCategory = "Earnings" | "Withdrawal" | "Bonus";
type TransactionFilter = "All" | TransactionCategory;

interface Transaction {
  id: string;
  group: string;
  category: TransactionCategory;
  title: string;
  description: string;
  time: string;
  amount: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  isDebit?: boolean;
}

const TRANSACTIONS: Transaction[] = [
  {
    id: "today-ride",
    group: "Today, 26 May 2026",
    category: "Earnings",
    title: "Ride Earning",
    description: "Lekki Phase I\n→ VI, Lagos",
    time: "08:45 AM",
    amount: "+ ₦4,800.00",
    icon: "car",
  },
  {
    id: "today-withdrawal",
    group: "Today, 26 May 2026",
    category: "Withdrawal",
    title: "Withdrawal",
    description: "Paid to Opay",
    time: "09:30 PM",
    amount: "- ₦4,800.00",
    icon: "wallet",
    isDebit: true,
  },
  {
    id: "today-bonus",
    group: "Today, 26 May 2026",
    category: "Bonus",
    title: "Bonus",
    description: "Weekend",
    time: "12:45 AM",
    amount: "+ ₦1,500.00",
    icon: "gift",
  },
  {
    id: "yesterday-ride-one",
    group: "Yesterday, 25 May 2026",
    category: "Earnings",
    title: "Ride Earning",
    description: "Lekki Phase I\n→ VI, Lagos",
    time: "08:45 AM",
    amount: "+ ₦4,800.00",
    icon: "car",
  },
  {
    id: "yesterday-ride-two",
    group: "Yesterday, 25 May 2026",
    category: "Earnings",
    title: "Ride Earning",
    description: "Lekki Phase I\n→ VI, Lagos",
    time: "08:45 AM",
    amount: "+ ₦4,800.00",
    icon: "car",
  },
];

const OLDER_TRANSACTIONS: Transaction[] = [
  {
    id: "older-ride",
    group: "Sunday, 24 May 2026",
    category: "Earnings",
    title: "Ride Earning",
    description: "Lekki Phase I\n→ VI, Lagos",
    time: "10:15 AM",
    amount: "+ ₦3,600.00",
    icon: "car",
  },
  {
    id: "older-bonus",
    group: "Sunday, 24 May 2026",
    category: "Bonus",
    title: "Bonus",
    description: "Weekend",
    time: "11:20 AM",
    amount: "+ ₦1,000.00",
    icon: "gift",
  },
];

const FILTERS: TransactionFilter[] = [
  "All",
  "Earnings",
  "Withdrawal",
  "Bonus",
];

export default function TransactionHistoryScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<TransactionFilter>("All");
  const [showMore, setShowMore] = useState(false);

  const transactions = useMemo(() => {
    const allTransactions = showMore
      ? [...TRANSACTIONS, ...OLDER_TRANSACTIONS]
      : TRANSACTIONS;

    return selectedFilter === "All"
      ? allTransactions
      : allTransactions.filter(
          (transaction) => transaction.category === selectedFilter,
        );
  }, [selectedFilter, showMore]);

  const transactionGroups = useMemo(
    () =>
      transactions.reduce<Array<{ title: string; transactions: Transaction[] }>>(
        (groups, transaction) => {
          let group = groups.find((item) => item.title === transaction.group);
          if (!group) {
            group = { title: transaction.group, transactions: [] };
            groups.push(group);
          }
          group.transactions.push(transaction);
          return groups;
        },
        [],
      ),
    [transactions],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to wallet"
          >
            <Ionicons name="chevron-back" size={21} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transaction History</Text>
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
          <View style={styles.summaryCard}>
            <View>
              <Text style={styles.summaryLabel}>Total Earning</Text>
              <Text style={styles.summaryAmount}>₦34,570.00</Text>
            </View>
            <TouchableOpacity
              style={styles.periodButton}
              onPress={() =>
                Alert.alert(
                  "Transaction period",
                  "Showing sample transactions for this month.",
                )
              }
              accessibilityRole="button"
              accessibilityLabel="Transaction period, this month"
            >
              <Text style={styles.periodText}>This Month</Text>
              <Ionicons name="chevron-down" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Transaction History</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {FILTERS.map((filter) => {
              const isSelected = filter === selectedFilter;
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterButton, isSelected && styles.selectedFilter]}
                  onPress={() => setSelectedFilter(filter)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isSelected && styles.selectedFilterText,
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {transactionGroups.map((group) => (
            <View key={group.title} style={styles.group}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              <View style={styles.transactionCard}>
                {group.transactions.map((transaction, index) => (
                  <View
                    key={transaction.id}
                    style={[
                      styles.transactionRow,
                      index > 0 && styles.transactionSeparator,
                    ]}
                  >
                    <View style={styles.transactionIcon}>
                      <Ionicons
                        name={transaction.icon}
                        size={20}
                        color="#32AE5A"
                      />
                    </View>
                    <View style={styles.transactionDetails}>
                      <View style={styles.transactionHeading}>
                        <Text style={styles.transactionTitle}>
                          {transaction.title}
                        </Text>
                        <Text style={styles.transactionTime}>
                          {transaction.time}
                        </Text>
                      </View>
                      <Text style={styles.transactionDescription}>
                        {transaction.description}
                      </Text>
                    </View>
                    <View style={styles.transactionAmountBlock}>
                      <Text
                        style={[
                          styles.transactionAmount,
                          transaction.isDebit && styles.debitAmount,
                        ]}
                      >
                        {transaction.amount}
                      </Text>
                      <Text style={styles.completed}>Completed</Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color="#9CA3AF"
                    />
                  </View>
                ))}
              </View>
            </View>
          ))}

          {transactionGroups.length === 0 && (
            <Text style={styles.emptyState}>
              No transactions found for this category.
            </Text>
          )}

          {!showMore && (
            <TouchableOpacity
              style={styles.loadMoreButton}
              onPress={() => setShowMore(true)}
              accessibilityRole="button"
            >
              <Text style={styles.loadMoreText}>Load more</Text>
            </TouchableOpacity>
          )}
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
    paddingHorizontal: 16,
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
  content: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 20 },
  summaryCard: {
    minHeight: 100,
    backgroundColor: "#31A957",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryLabel: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  summaryAmount: {
    fontFamily: "bold",
    fontSize: 16,
    color: "#FFFFFF",
    marginTop: 2,
  },
  periodButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
  },
  periodText: { fontFamily: "semibold", fontSize: 12, color: "#FFFFFF" },
  sectionTitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
    marginBottom: 8,
  },
  filters: { gap: 14, paddingBottom: 10 },
  filterButton: {
    minWidth: 54,
    height: 24,
    paddingHorizontal: 20,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#43B665",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  selectedFilter: { backgroundColor: "#31A957", borderColor: "#31A957" },
  filterText: { fontFamily: "semibold", fontSize: 12, color: "#34A853" },
  selectedFilterText: { color: "#FFFFFF" },
  group: { marginBottom: 12 },
  groupTitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#3D4145",
    marginBottom: 8,
    marginTop: 8,
  },
  transactionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDE3E0",
    borderRadius: 11,
    paddingHorizontal: 10,
  },
  transactionRow: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  transactionSeparator: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#D9DEDC",
  },
  transactionIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#D8F1E0",
    alignItems: "center",
    justifyContent: "center",
  },
  transactionDetails: { flex: 1, minWidth: 0 },
  transactionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },
  transactionTitle: {
    flexShrink: 1,
    fontFamily: "medium",
    fontSize: 14,
    color: "#202428",
  },
  transactionTime: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#8A929A",
  },
  transactionDescription: {
    fontFamily: "regular",
    fontSize: 12,
    lineHeight: 12,
    color: "#8A929A",
    marginTop: 2,
  },
  transactionAmountBlock: { minWidth: 76, alignItems: "flex-end" },
  transactionAmount: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#35B55C",
  },
  debitAmount: { color: "#F3424D" },
  completed: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#35B55C",
    marginTop: 2,
  },
  emptyState: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#7B8491",
    textAlign: "center",
    paddingVertical: 30,
  },
  loadMoreButton: { alignItems: "center", paddingVertical: 4 },
  loadMoreText: { fontFamily: "medium", fontSize: 12, color: "#31A957" },
});
