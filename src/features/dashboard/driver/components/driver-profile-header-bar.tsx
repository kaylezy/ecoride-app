import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface DriverProfileHeaderBarProps {
  onSettings?: () => void;
}

export const DriverProfileHeaderBar: React.FC<DriverProfileHeaderBarProps> = ({
  onSettings,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.spacer} />
      <Text style={styles.title}>Profile</Text>
      <TouchableOpacity style={styles.iconButton} onPress={onSettings}>
        <Ionicons name="settings-outline" size={20} color="#34A853" />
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
  spacer: {
    width: 40,
  },
  title: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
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
});
