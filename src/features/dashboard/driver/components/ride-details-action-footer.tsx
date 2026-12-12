import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RideDetailsActionFooterProps {
  onStartRide: () => void;
  onCancelRide: () => void;
}

export function RideDetailsActionFooter({
  onStartRide,
  onCancelRide,
}: RideDetailsActionFooterProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.startButton]}
        onPress={onStartRide}
        accessibilityRole="button"
      >
        <Text style={styles.startText}>Start Ride</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={onCancelRide}
        accessibilityRole="button"
      >
        <Text style={styles.cancelText}>Cancel Ride</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", gap: 12, paddingTop: 8 },
  button: {
    flex: 1,
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  startButton: { backgroundColor: "#34A853" },
  cancelButton: { backgroundColor: "#F32937" },
  startText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
  cancelText: { fontFamily: "semibold", fontSize: 14, color: "#FFFFFF" },
});
