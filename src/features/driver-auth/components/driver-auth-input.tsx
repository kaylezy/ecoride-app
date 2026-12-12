import Feather from "@expo/vector-icons/Feather";
import React, { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface DriverAuthInputProps extends TextInputProps {
  label: string;
  leading?: ReactNode;
  password?: boolean;
}

export function DriverAuthInput({
  label,
  leading,
  password = false,
  ...inputProps
}: DriverAuthInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        {leading ? <View style={styles.leading}>{leading}</View> : null}
        <TextInput
          {...inputProps}
          style={styles.input}
          secureTextEntry={password && !isPasswordVisible}
          placeholderTextColor="#C5C9C8"
        />
        {password ? (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible((visible) => !visible)}
            style={styles.eyeButton}
            accessibilityRole="button"
            accessibilityLabel={
              isPasswordVisible ? "Hide password" : "Show password"
            }
          >
            <Feather
              name={isPasswordVisible ? "eye-off" : "eye"}
              size={17}
              color="#7B8380"
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 10 },
  label: {
    fontFamily: "medium",
    fontSize: 16,
    color: "#222B28",
    marginBottom: 4,
  },
  inputRow: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E6E4",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
  },
  leading: {
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 9,
  },
  input: {
    flex: 1,
    minHeight: 40,
    paddingVertical: 0,
    fontFamily: "regular",
    fontSize: 16,
    color: "#111827",
  },
  eyeButton: { padding: 5 },
});
