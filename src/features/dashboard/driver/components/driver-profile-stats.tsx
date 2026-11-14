import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface DriverProfileStatsProps {
  ridesCompleted: number;
  spent: string;
  saved: string;
}

export const DriverProfileStats: React.FC<DriverProfileStatsProps> = ({
  ridesCompleted,
  spent,
  saved,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.item}>
        <Text style={styles.value}>{ridesCompleted}</Text>
        <Text style={styles.label}>Rides Completed</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text style={styles.value}>₦ {spent}</Text>
        <Text style={styles.label}>Spent</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text style={styles.value}>₦ {saved}</Text>
        <Text style={styles.label}>Saved</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 16,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  item: {
    flex: 1,
    alignItems: "center",
  },
  value: {
    fontFamily: "bold",
    fontSize: 16,
    color: "#111827",
    marginBottom: 4,
  },
  label: {
    fontFamily: "regular",
    fontSize: 11,
    color: "#6B7280",
    textAlign: "center",
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: "#E5E7EB",
  },
});
