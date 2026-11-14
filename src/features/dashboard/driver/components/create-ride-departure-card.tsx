import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CreateRideDepartureCardProps {
  dateLabel: string;
  timeLabel: string;
  onPressDate?: () => void;
  onPressTime?: () => void;
}

export const CreateRideDepartureCard: React.FC<
  CreateRideDepartureCardProps
> = ({ dateLabel, timeLabel, onPressDate, onPressTime }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Departure time/date</Text>
      <View style={styles.card}>
        <TouchableOpacity style={styles.row} onPress={onPressDate}>
          <View style={styles.left}>
            <Ionicons name="calendar-outline" size={18} color="#34A853" />
            <View style={styles.textBlock}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{dateLabel}</Text>
            </View>
          </View>
          <Ionicons name="chevron-down" size={18} color="#9CA3AF" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row} onPress={onPressTime}>
          <View style={styles.left}>
            <Ionicons name="time-outline" size={18} color="#34A853" />
            <View style={styles.textBlock}>
              <Text style={styles.fieldLabel}>Time</Text>
              <Text style={styles.fieldValue}>{timeLabel}</Text>
            </View>
          </View>
          <Ionicons name="chevron-down" size={18} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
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
    paddingVertical: 4,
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
    flex: 1,
    gap: 12,
  },
  textBlock: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 2,
  },
  fieldValue: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginLeft: 30,
  },
});
