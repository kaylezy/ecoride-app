import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface SettingsRowItemProps {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  type?: "link" | "toggle";
  toggleValue?: boolean;
  onToggleChange?: (val: boolean) => void;
  onPress?: () => void;
  showDivider?: boolean;
}

export const SettingsRowItem: React.FC<SettingsRowItemProps> = ({
  icon,
  title,
  type = "link",
  toggleValue = false,
  onToggleChange,
  onPress,
  showDivider = true,
}) => {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={styles.container}
        activeOpacity={type === "link" ? 0.7 : 1}
        onPress={type === "link" ? onPress : undefined}
      >
        <View style={styles.leftContent}>
          <Ionicons name={icon} size={20} color="#34A853" />
          <Text style={styles.title}>{title}</Text>
        </View>

        {type === "toggle" ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggleChange}
            trackColor={{ false: "#E5E7EB", true: "#34A853" }}
            thumbColor="#FFFFFF"
          />
        ) : (
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        )}
      </TouchableOpacity>
      {showDivider && <View style={styles.divider} />}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#FFFFFF",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginLeft: 48,
  },
});