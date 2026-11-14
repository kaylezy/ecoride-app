import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { PaymentMethod } from "../types/createRideTypes";

interface CreateRidePaymentMethodProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export const CreateRidePaymentMethod: React.FC<
  CreateRidePaymentMethodProps
> = ({ value, onChange }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Payment Method</Text>
      <TouchableOpacity
        style={styles.option}
        onPress={() => onChange("wallet")}
        activeOpacity={0.8}
      >
        <View
          style={[styles.radioOuter, value === "wallet" && styles.radioOuterActive]}
        >
          {value === "wallet" ? <View style={styles.radioInner} /> : null}
        </View>
        <Text style={styles.optionLabel}>Wallet</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#111827",
    marginBottom: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterActive: {
    borderColor: "#34A853",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#34A853",
  },
  optionLabel: {
    fontFamily: "medium",
    fontSize: 15,
    color: "#111827",
  },
});
