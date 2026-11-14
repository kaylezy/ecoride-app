import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

interface CreateRideTypeToggleProps {
  isOneWay: boolean;
  onChange: (value: boolean) => void;
}

export const CreateRideTypeToggle: React.FC<CreateRideTypeToggleProps> = ({
  isOneWay,
  onChange,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Ride Type</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.left}>
            <Ionicons name="arrow-forward" size={18} color="#34A853" />
            <Text style={styles.title}>One-way</Text>
          </View>
          <Switch
            value={isOneWay}
            onValueChange={onChange}
            trackColor={{ false: "#E5E7EB", true: "#34A853" }}
            thumbColor="#FFFFFF"
          />
        </View>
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
    paddingVertical: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
  },
});
