import { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from "react-native";

type TextInputFieldProps = TextInputProps & {
  label?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  containerStyle?: ViewStyle;
  inputRowStyle?: ViewStyle;
};

const TextInputField = ({
  label,
  prefix,
  suffix,
  containerStyle,
  inputRowStyle,
  style,
  ...props
}: TextInputFieldProps) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputRow, inputRowStyle]}>
        {prefix ? <View style={styles.prefix}>{prefix}</View> : null}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor="#9CA3AF"
          {...props}
        />
        {suffix ? <View style={styles.suffix}>{suffix}</View> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 16,
  },
  label: {
    fontFamily: "medium",
    color: "#111827",
    fontSize: 14,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFF",
    borderRadius: 50,
    paddingHorizontal: 16,
    minHeight: 56,
    borderWidth: 1,
    borderColor: "#acaeac",
  },
  prefix: {
    marginRight: 20,
  },
  suffix: {
    marginLeft: 10,
  },
  input: {
    flex: 1,
    color: "#111827",
    fontSize: 16,
    fontFamily: "regular",
    minHeight: 50,
  },
});

export default TextInputField;
