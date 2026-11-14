import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WalletQuickAction } from "../types/walletTypes";

interface WalletQuickActionsProps {
  actions: WalletQuickAction[];
  onPressAction?: (actionId: string) => void;
}

export const WalletQuickActions: React.FC<WalletQuickActionsProps> = ({
  actions,
  onPressAction,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      {actions.map((action) => (
        <TouchableOpacity
          key={action.id}
          style={styles.row}
          onPress={() => onPressAction?.(action.id)}
          activeOpacity={0.8}
        >
          <View style={styles.left}>
            <Ionicons name={action.icon} size={20} color="#34A853" />
            <Text style={styles.title}>{action.title}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 10,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
  },
});
