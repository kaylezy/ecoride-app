import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { UpcomingRideSummary } from "../types/upcomingRideTypes";

interface UpcomingRideSummaryCardProps {
  summary: UpcomingRideSummary;
}

export const UpcomingRideSummaryCard: React.FC<
  UpcomingRideSummaryCardProps
> = ({ summary }) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.iconCircle}>
          <Ionicons name="time-outline" size={20} color="#34A853" />
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.title}>Stay on schedule</Text>
          <Text style={styles.subtitle}>
            You have <Text style={styles.highlight}>{summary.ridesToday}</Text>{" "}
            rides today
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.right}>
        <Text style={styles.earningLabel}>Total Earning</Text>
        <Text style={styles.earningValue}>{summary.totalEarning}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#EAF8EE",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  left: {
    flex: 1.3,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginBottom: 2,
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#4B5563",
  },
  highlight: {
    fontFamily: "bold",
    color: "#111827",
  },
  divider: {
    width: 1,
    height: 42,
    backgroundColor: "#C6E7CF",
    marginHorizontal: 12,
  },
  right: {
    flex: 1,
    alignItems: "flex-start",
  },
  earningLabel: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#4B5563",
    marginBottom: 4,
  },
  earningValue: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
  },
});
