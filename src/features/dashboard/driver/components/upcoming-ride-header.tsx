import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface UpcomingRideHeaderProps {
  onBack: () => void;
  onNotifications?: () => void;
}

export const UpcomingRideHeader: React.FC<UpcomingRideHeaderProps> = ({
  onBack,
  onNotifications,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton} onPress={onBack}>
        <Ionicons name="chevron-back" size={22} color="#111827" />
      </TouchableOpacity>

      <Text style={styles.title}>Upcoming Ride</Text>

      <TouchableOpacity
        style={styles.iconButton}
        onPress={onNotifications}
        disabled={!onNotifications}
      >
        <Ionicons name="notifications-outline" size={20} color="#34A853" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
  },
});
