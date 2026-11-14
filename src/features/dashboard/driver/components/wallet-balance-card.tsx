import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WalletBalance } from "../types/walletTypes";

interface WalletBalanceCardProps {
  balance: WalletBalance;
  isVisible: boolean;
  onToggleVisibility: () => void;
}

export const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({
  balance,
  isVisible,
  onToggleVisibility,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.label}>Wallet balance</Text>
        <TouchableOpacity onPress={onToggleVisibility} hitSlop={8}>
          <Ionicons
            name={isVisible ? "eye-outline" : "eye-off-outline"}
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.balance}>
        {isVisible ? balance.balance : "₦ ••••••"}
      </Text>

      <Text style={styles.available}>
        {isVisible ? balance.availableForWithdrawal : "₦ ••••••"} Available for
        withdrawal
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#34A853",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#D9F8D9",
  },
  balance: {
    fontFamily: "bold",
    fontSize: 32,
    color: "#FFFFFF",
    marginBottom: 8,
  },
  available: {
    fontFamily: "medium",
    fontSize: 13,
    color: "#E8F5E9",
  },
});
