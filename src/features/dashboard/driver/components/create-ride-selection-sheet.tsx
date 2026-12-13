import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface SelectionOption {
  label: string;
  value: string;
}

interface CreateRideSelectionSheetProps {
  visible: boolean;
  title: string;
  options: SelectionOption[];
  selectedValue?: string;
  multiSelectValues?: string[];
  multiSelect?: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
}

export const CreateRideSelectionSheet: React.FC<
  CreateRideSelectionSheetProps
> = ({
  visible,
  title,
  options,
  selectedValue,
  multiSelectValues = [],
  multiSelect = false,
  onClose,
  onSelect,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.title}>{title}</Text>
          <ScrollView
            style={styles.optionsList}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            {options.map((option) => {
              const isSelected = multiSelect
                ? multiSelectValues.includes(option.value)
                : selectedValue === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  style={[styles.option, isSelected && styles.optionSelected]}
                  onPress={() => onSelect(option.value)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {multiSelect ? (
            <TouchableOpacity style={styles.doneButton} onPress={onClose}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "flex-end",
  },
  sheet: {
    maxHeight: "85%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  title: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
    marginBottom: 16,
  },
  optionsList: {
    maxHeight: "60%",
  },
  option: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: "#F9FAFB",
  },
  optionSelected: {
    backgroundColor: "#E8F5E9",
  },
  optionText: {
    fontFamily: "medium",
    fontSize: 15,
    color: "#374151",
  },
  optionTextSelected: {
    color: "#34A853",
    fontFamily: "semibold",
  },
  doneButton: {
    marginTop: 8,
    backgroundColor: "#34A853",
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: "center",
  },
  doneText: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});
