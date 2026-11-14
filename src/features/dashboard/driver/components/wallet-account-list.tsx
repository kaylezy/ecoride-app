import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LinkedAccount } from "../types/walletTypes";

interface WalletAccountListProps {
  accounts: LinkedAccount[];
  onManage?: () => void;
}

export const WalletAccountList: React.FC<WalletAccountListProps> = ({
  accounts,
  onManage,
}) => {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity onPress={onManage}>
          <Text style={styles.manageText}>Manage &gt;</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {accounts.map((account, index) => (
          <View key={account.id}>
            <View style={styles.row}>
              <View style={styles.left}>
                <View style={styles.iconBox}>
                  <Ionicons name={account.icon} size={18} color="#34A853" />
                </View>
                <View>
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{account.name}</Text>
                    {account.isPrimary ? (
                      <View style={styles.primaryBadge}>
                        <Text style={styles.primaryText}>Primary</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.number}>{account.maskedNumber}</Text>
                </View>
              </View>
            </View>
            {index < accounts.length - 1 ? <View style={styles.divider} /> : null}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
  },
  manageText: {
    fontFamily: "semibold",
    fontSize: 13,
    color: "#34A853",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 2,
  },
  name: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
  },
  primaryBadge: {
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  primaryText: {
    fontFamily: "semibold",
    fontSize: 10,
    color: "#34A853",
  },
  number: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#6B7280",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginLeft: 50,
  },
});
