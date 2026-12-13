import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WalletAccountList } from "../components/wallet-account-list";
import { WalletActionGrid } from "../components/wallet-action-grid";
import { WalletBalanceCard } from "../components/wallet-balance-card";
import { WalletHeader } from "../components/wallet-header";
import { WalletQuickActions } from "../components/wallet-quick-actions";
import {
  LinkedAccount,
  WalletBalance,
  WalletQuickAction,
} from "../types/walletTypes";

const BALANCE: WalletBalance = {
  balance: "₦ 27,850.00",
  availableForWithdrawal: "₦ 22,550.00",
};

const ACCOUNTS: LinkedAccount[] = [
  {
    id: "gtbank",
    name: "GTBank",
    maskedNumber: "*****56789",
    icon: "business-outline",
  },
  {
    id: "opay",
    name: "Opay Wallet",
    maskedNumber: "*****56789",
    icon: "wallet-outline",
    isPrimary: true,
  },
];

const QUICK_ACTIONS: WalletQuickAction[] = [
  {
    id: "transaction-history",
    title: "Transaction History",
    icon: "time-outline",
  },
  {
    id: "earning-goal",
    title: "Earnings Goal",
    icon: "document-text-outline",
  },
];

export default function EarningsScreen() {
  const router = useRouter();
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const notifySoon = (feature: string) => {
    Alert.alert(feature, "This feature will be available soon.");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <WalletHeader
          onBack={() => router.replace("/(driver-tabs)" as any)}
          onNotifications={() => router.push("/notifications")}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <WalletBalanceCard
            balance={BALANCE}
            isVisible={isBalanceVisible}
            onToggleVisibility={() => setIsBalanceVisible((prev) => !prev)}
          />

          <WalletActionGrid
            onAddMoney={() => notifySoon("Add Money")}
            onWithdraw={() => notifySoon("Withdraw")}
            onEarning={() => router.push("/earning-summary")}
          />

          <WalletAccountList
            accounts={ACCOUNTS}
            onManage={() => notifySoon("Manage Accounts")}
          />

          <WalletQuickActions
            actions={QUICK_ACTIONS}
            onPressAction={(actionId) => {
              if (actionId === "transaction-history") {
                router.push("/transaction-history");
                return;
              }
              router.push("/earning-goal");
            }}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FEF5",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  scrollContent: {
    paddingBottom: 28,
  },
});
