import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { DriverProfileMenuItem } from "../types/driverProfileTypes";

interface DriverProfileMenuProps {
  items: DriverProfileMenuItem[];
  onPressItem?: (itemId: string) => void;
}

export const DriverProfileMenu: React.FC<DriverProfileMenuProps> = ({
  items,
  onPressItem,
}) => {
  return (
    <View>
      {items.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.row}
          onPress={() => onPressItem?.(item.id)}
          activeOpacity={0.8}
        >
          <View style={styles.left}>
            <Ionicons name={item.icon} size={20} color="#34A853" />
            <Text style={styles.title}>{item.title}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 15,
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
