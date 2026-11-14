import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RepeatDay } from "../types/createRideTypes";

interface CreateRideRepeatRowProps {
  selectedDays: RepeatDay[];
  onPress: () => void;
}

export const CreateRideRepeatRow: React.FC<CreateRideRepeatRowProps> = ({
  selectedDays,
  onPress,
}) => {
  const label =
    selectedDays.length > 0 ? selectedDays.join(", ") : "Selected days";

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Repeat Ride</Text>
      <TouchableOpacity style={styles.card} onPress={onPress}>
        <View style={styles.left}>
          <View style={styles.circleIcon} />
          <Text style={styles.title}>Repeat Ride</Text>
        </View>
        <View style={styles.right}>
          <Text style={styles.value} numberOfLines={1}>
            {label}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#9CA3AF" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  sectionLabel: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  circleIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#34A853",
  },
  title: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    maxWidth: "45%",
  },
  value: {
    fontFamily: "medium",
    fontSize: 13,
    color: "#6B7280",
  },
});
