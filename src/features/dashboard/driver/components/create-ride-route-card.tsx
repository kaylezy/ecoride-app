import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CreateRideRouteCardProps {
  from: string;
  to: string;
  onPressFrom?: () => void;
  onPressTo?: () => void;
}

export const CreateRideRouteCard: React.FC<CreateRideRouteCardProps> = ({
  from,
  to,
  onPressFrom,
  onPressTo,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Route</Text>
      <View style={styles.card}>
        <TouchableOpacity style={styles.row} onPress={onPressFrom}>
          <View style={styles.left}>
            <View style={styles.indicatorColumn}>
              <View style={styles.fromDot} />
              <View style={styles.dottedLine}>
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.fieldLabel}>From</Text>
              <Text style={styles.fieldValue} numberOfLines={1}>
                {from}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.row} onPress={onPressTo}>
          <View style={styles.left}>
            <View style={styles.indicatorColumn}>
              <Ionicons name="location" size={16} color="#EA4335" />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.fieldLabel}>To</Text>
              <Text style={styles.fieldValue} numberOfLines={1}>
                {to}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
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
    marginRight: 8,
  },
  indicatorColumn: {
    width: 20,
    alignItems: "center",
    marginRight: 12,
  },
  fromDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#34A853",
  },
  dottedLine: {
    marginTop: 4,
    alignItems: "center",
    gap: 3,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#D1D5DB",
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
    marginLeft: 32,
  },
});
