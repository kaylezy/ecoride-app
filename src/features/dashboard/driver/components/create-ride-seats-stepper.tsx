import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CreateRideSeatsStepperProps {
  seats: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export const CreateRideSeatsStepper: React.FC<CreateRideSeatsStepperProps> = ({
  seats,
  min = 1,
  max = 8,
  onChange,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Seats</Text>
      <View style={styles.card}>
        <View style={styles.left}>
          <Ionicons name="car-outline" size={20} color="#34A853" />
          <Text style={styles.title}>Seats</Text>
        </View>

        <View style={styles.stepper}>
          <TouchableOpacity
            style={styles.stepButton}
            onPress={() => onChange(Math.max(min, seats - 1))}
            disabled={seats <= min}
          >
            <Ionicons
              name="remove"
              size={18}
              color={seats <= min ? "#D1D5DB" : "#111827"}
            />
          </TouchableOpacity>

          <Text style={styles.seatCount}>{seats}</Text>

          <TouchableOpacity
            style={styles.stepButton}
            onPress={() => onChange(Math.min(max, seats + 1))}
            disabled={seats >= max}
          >
            <Ionicons
              name="add"
              size={18}
              color={seats >= max ? "#D1D5DB" : "#111827"}
            />
          </TouchableOpacity>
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
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  seatCount: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#34A853",
    minWidth: 20,
    textAlign: "center",
  },
});
