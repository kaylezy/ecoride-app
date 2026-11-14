import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface WalletActionGridProps {
  onAddMoney?: () => void;
  onWithdraw?: () => void;
  onEarning?: () => void;
}

export const WalletActionGrid: React.FC<WalletActionGridProps> = ({
  onAddMoney,
  onWithdraw,
  onEarning,
}) => {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.card} onPress={onAddMoney}>
        <View style={styles.iconBox}>
          <Ionicons name="cash-outline" size={22} color="#34A853" />
        </View>
        <Text style={styles.label}>Add Money</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={onWithdraw}>
        <View style={styles.iconBox}>
          <Ionicons name="arrow-up-circle-outline" size={22} color="#34A853" />
        </View>
        <Text style={styles.label}>Withdraw</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, styles.cardActive]} onPress={onEarning}>
        <View style={[styles.iconBox, styles.iconBoxActive]}>
          <Ionicons name="sync-outline" size={22} color="#34A853" />
        </View>
        <Text style={styles.label}>Earning</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 16,
    alignItems: "center",
  },
  cardActive: {
    borderColor: "#34A853",
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  iconBoxActive: {
    backgroundColor: "#DDF5E3",
  },
  label: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#111827",
  },
});
