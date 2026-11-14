import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface CreateRideFareInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const CreateRideFareInput: React.FC<CreateRideFareInputProps> = ({
  value,
  onChange,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Fare per seat</Text>
      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          value={value}
          onChangeText={onChange}
        />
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
  inputWrap: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    minHeight: 54,
    justifyContent: "center",
  },
  input: {
    fontFamily: "regular",
    fontSize: 15,
    color: "#111827",
    paddingVertical: 14,
  },
});
