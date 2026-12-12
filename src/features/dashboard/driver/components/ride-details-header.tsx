import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RideDetailsHeaderProps {
  onBack: () => void;
  onNotifications?: () => void;
}

export function RideDetailsHeader({
  onBack,
  onNotifications,
}: RideDetailsHeaderProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Ionicons name="chevron-back" size={22} color="#111827" />
      </TouchableOpacity>
      <Text style={styles.title}>Ride Details</Text>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onNotifications}
        disabled={!onNotifications}
        accessibilityRole="button"
        accessibilityLabel="Notifications"
      >
        <Ionicons name="notifications-outline" size={19} color="#34A853" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEF0F1",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
  },
});
