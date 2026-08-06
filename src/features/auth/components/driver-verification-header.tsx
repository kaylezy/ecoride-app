import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface VerificationHeaderProps {
  onBack: () => void;
  completedCount: number;
  totalSteps?: number;
}

export const VerificationHeader: React.FC<VerificationHeaderProps> = ({
  onBack,
  completedCount,
  totalSteps = 4,
}) => {
  return (
    <View style={styles.headerRow}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="chevron-back" size={20} color="#111827" />
      </TouchableOpacity>

      <View style={styles.stepsRow}>
        {/* Step 1 & 2 - Static Completed */}
        <View style={[styles.stepCircle, styles.stepCompleted]}>
          <Ionicons name="checkmark" size={12} color="#FFF" />
        </View>
        <View style={[styles.stepLine, styles.stepLineActive]} />

        <View style={[styles.stepCircle, styles.stepCompleted]}>
          <Ionicons name="checkmark" size={12} color="#FFF" />
        </View>

        {/* Dynamic Steps */}
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepIndex = index + 1;
          const isCompleted = completedCount >= stepIndex;
          return (
            <React.Fragment key={stepIndex}>
              <View
                style={[styles.stepLine, isCompleted && styles.stepLineActive]}
              />
              <View
                style={[styles.stepCircle, isCompleted && styles.stepCompleted]}
              >
                {isCompleted && (
                  <Ionicons name="checkmark" size={12} color="#FFF" />
                )}
              </View>
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    // marginVertical: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },
  stepsRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 16,
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCompleted: {
    backgroundColor: "#34A853",
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 2,
  },
  stepLineActive: {
    backgroundColor: "#34A853",
  },
});
