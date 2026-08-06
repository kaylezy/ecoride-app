import { StyleSheet, Text, TouchableOpacity } from "react-native";

type CustomButtonProps = {
  text: string;
  textColor?: string;
  style?: object;
  onPress: () => void;
  disabled?: boolean;
};

const CustomButton = ({
  text,
  textColor,
  style,
  onPress,
  disabled = false,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.container, style, disabled && styles.disabled]}
    >
      <Text style={[styles.text, { color: textColor ? textColor : "white" }]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#34A853",
    height: 56,
    width: 371,
    borderRadius: 50,
    justifyContent: "center",
    padding: 10,
  },
  disabled: {
    opacity: 0.65,
  },
  text: {
    textAlign: "center",
    fontFamily: "medium",
    fontSize: 16,
  },
});

export default CustomButton;
