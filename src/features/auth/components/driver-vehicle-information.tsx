import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export interface VehicleFormData {
  make: string;
  model: string;
  year: string;
  number: string;
  colour: string;
}

interface VehicleInfoModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: () => void;
  formData: VehicleFormData;
  setFormData: React.Dispatch<React.SetStateAction<VehicleFormData>>;
}

export const VehicleInfoModal: React.FC<VehicleInfoModalProps> = ({
  visible,
  onClose,
  onSubmit,
  formData,
  setFormData,
}) => {
  const updateField = (key: keyof VehicleFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onClose}>
            <Ionicons name="chevron-back" size={20} color="#111827" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.modalScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Vehicle Information</Text>
          <Text style={styles.subTitle}>Tell us about your driving</Text>

          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Vehicle Make</Text>
              <TextInput
                style={styles.input}
                placeholder="Select option"
                placeholderTextColor="#9CA3AF"
                value={formData.make}
                onChangeText={(text) => updateField("make", text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Vehicle Model</Text>
              <TextInput
                style={styles.input}
                placeholder="Select option"
                placeholderTextColor="#9CA3AF"
                value={formData.model}
                onChangeText={(text) => updateField("model", text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Year of Manufacture</Text>
              <TextInput
                style={styles.input}
                placeholder="Select option"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={formData.year}
                onChangeText={(text) => updateField("year", text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Vehicle Number</Text>
              <TextInput
                style={styles.input}
                placeholder="ABC-234-78"
                placeholderTextColor="#D1D5DB"
                value={formData.number}
                onChangeText={(text) => updateField("number", text)}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Vehicle Colour</Text>
              <TextInput
                style={styles.input}
                placeholder="Select option"
                placeholderTextColor="#9CA3AF"
                value={formData.colour}
                onChangeText={(text) => updateField("colour", text)}
              />
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.continueBtn}
            activeOpacity={0.8}
            onPress={onSubmit}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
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
  modalScrollContent: {
    paddingBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  formContainer: {
    marginTop: 20,
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  footer: {
    paddingVertical: 16,
  },
  continueBtn: {
    backgroundColor: "#34A853",
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  continueBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
