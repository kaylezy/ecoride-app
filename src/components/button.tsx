import { StyleSheet, Text, TouchableOpacity } from "react-native";

type CustomButtonProps = {
  text: string;
  textColor?: string;
  style?: object;
  onPress: () => void;
};

const CustomButton = ({
  text,
  textColor,
  style,
  onPress,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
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
  text: {
    textAlign: "center",
    fontFamily: "medium",
    fontSize: 16,
  },
});

export default CustomButton;
