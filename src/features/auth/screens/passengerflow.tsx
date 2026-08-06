import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../../components/button";
import TextInputField from "../../../components/textinput";
import { dashboardApi } from "../../dashboard/api/dashboardApi";

const genders = ["Male", "Female", "Other"];
const occupations = ["Student", "Driver", "Employee", "Business Owner"];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysForMonth(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = firstDay.getDay();
  const days: Array<number | null> = [];

  for (let i = 0; i < offset; i += 1) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push(day);
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

function formatDateDisplay(date: Date) {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatDatePayload(date: Date) {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}

export default function PassengerFlow() {
  const router = useRouter();
  const [gender, setGender] = useState("Male");
  const [occupation, setOccupation] = useState("Student");
  const [homeLocation, setHomeLocation] = useState("");
  const [officeLocation, setOfficeLocation] = useState("");
  const [dob, setDob] = useState(new Date(2000, 9, 10));

  const [loading, setLoading] = useState(false);

  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showOccupationModal, setShowOccupationModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [monthPointer, setMonthPointer] = useState(new Date(2000, 9, 10));

  const days = useMemo(() => getDaysForMonth(monthPointer), [monthPointer]);
  const monthLabel = useMemo(
    () =>
      monthPointer.toLocaleString("en-US", { month: "long", year: "numeric" }),
    [monthPointer],
  );

  const handleSelectDate = (day: number) => {
    const nextDate = new Date(
      monthPointer.getFullYear(),
      monthPointer.getMonth(),
      day,
    );
    setDob(nextDate);
    setShowCalendar(false);
  };

  const handlePrevMonth = () => {
    setMonthPointer(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setMonthPointer(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  const handleContinue = async () => {
    if (!homeLocation.trim() || !officeLocation.trim()) {
      Alert.alert("Missing Fields", "Please fill in all location fields.");
      return;
    }

    setLoading(true);

    try {
      const profileData = {
        gender: gender.toUpperCase(),
        occupation,
        homeLocation: homeLocation.trim(),
        officeLocation: officeLocation.trim(),
        dateOfBirth: formatDatePayload(dob),
      };

      await dashboardApi.savePassengerProfile(profileData);
      router.push("/verification-role" as any);
    } catch (error: any) {
      const message = error.response?.data?.message || "";

      // If the profile already exists on backend, continue to document upload
      if (message.includes("Passenger profile already exists")) {
        router.push("/verification-role" as any);
      } else {
        Alert.alert(
          "Profile Error",
          message || "Could not save profile details.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flexContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Progress */}
          <View style={styles.topRow}>
            <Pressable
              style={[styles.backButton, loading && styles.disabledOpacity]}
              onPress={() => router.back()}
              disabled={loading}
            >
              <MaterialIcons
                name="keyboard-arrow-left"
                size={28}
                color="#111827"
              />
            </Pressable>
            <View style={styles.stepRow}>
              <View style={styles.stepItem}>
                <View style={styles.stepCircleActive}>
                  <MaterialIcons name="check" size={16} color="#FFFFFF" />
                </View>
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepItem}>
                <View style={styles.stepCircle} />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepItem}>
                <View style={styles.stepCircle} />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepItem}>
                <View style={styles.stepCircle} />
              </View>
              <View style={styles.stepLine} />
              <View style={styles.stepItem}>
                <View style={styles.stepCircle} />
              </View>
            </View>
          </View>

          <Text style={styles.title}>Tell us about yourself</Text>

          {/* Form Inputs */}
          <Pressable
            onPress={() => !loading && setShowGenderModal(true)}
            disabled={loading}
          >
            <TextInputField
              label="Gender"
              value={gender}
              editable={false}
              suffix={
                <MaterialIcons
                  name="keyboard-arrow-down"
                  size={24}
                  color="#111827"
                />
              }
            />
          </Pressable>

          <Pressable
            onPress={() => !loading && setShowCalendar(true)}
            disabled={loading}
          >
            <TextInputField
              label="Date of Birth"
              value={formatDateDisplay(dob)}
              editable={false}
              suffix={
                <MaterialIcons
                  name="calendar-today"
                  size={22}
                  color="#34A853"
                />
              }
            />
          </Pressable>

          <Pressable
            onPress={() => !loading && setShowOccupationModal(true)}
            disabled={loading}
          >
            <TextInputField
              label="Occupation"
              value={occupation}
              editable={false}
              suffix={
                <MaterialIcons
                  name="keyboard-arrow-down"
                  size={24}
                  color="#111827"
                />
              }
            />
          </Pressable>

          <TextInputField
            label="Home Location"
            value={homeLocation}
            onChangeText={setHomeLocation}
            editable={!loading}
            suffix={
              <MaterialIcons name="location-on" size={22} color="#34A853" />
            }
          />

          <TextInputField
            label="Office Location"
            value={officeLocation}
            onChangeText={setOfficeLocation}
            editable={!loading}
            suffix={
              <MaterialIcons name="location-on" size={22} color="#34A853" />
            }
          />

          <View style={styles.buttonRow}>
            {loading ? (
              <View style={styles.loadingButton}>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text style={styles.loadingText}>Saving Profile...</Text>
              </View>
            ) : (
              <CustomButton text="Continue" onPress={handleContinue} />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Gender Picker Modal */}
      <Modal visible={showGenderModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {genders.map((option) => (
              <Pressable
                key={option}
                style={styles.modalItem}
                onPress={() => {
                  setGender(option);
                  setShowGenderModal(false);
                }}
              >
                <Text style={styles.modalText}>{option}</Text>
              </Pressable>
            ))}
            <Pressable
              style={[styles.modalItem, styles.modalClose]}
              onPress={() => setShowGenderModal(false)}
            >
              <Text style={[styles.modalText, styles.modalCloseText]}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Occupation Picker Modal */}
      <Modal visible={showOccupationModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {occupations.map((option) => (
              <Pressable
                key={option}
                style={styles.modalItem}
                onPress={() => {
                  setOccupation(option);
                  setShowOccupationModal(false);
                }}
              >
                <Text style={styles.modalText}>{option}</Text>
              </Pressable>
            ))}
            <Pressable
              style={[styles.modalItem, styles.modalClose]}
              onPress={() => setShowOccupationModal(false)}
            >
              <Text style={[styles.modalText, styles.modalCloseText]}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Calendar Modal */}
      <Modal visible={showCalendar} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.calendarModal}>
            <View style={styles.calendarHeader}>
              <Pressable onPress={handlePrevMonth} style={styles.calendarNav}>
                <MaterialIcons name="chevron-left" size={24} color="#111827" />
              </Pressable>
              <Text style={styles.calendarHeaderText}>{monthLabel}</Text>
              <Pressable onPress={handleNextMonth} style={styles.calendarNav}>
                <MaterialIcons name="chevron-right" size={24} color="#111827" />
              </Pressable>
            </View>

            <View style={styles.dayNamesRow}>
              {dayNames.map((day) => (
                <Text key={day} style={styles.dayName}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {days.map((day, index) => {
                const isSelected =
                  day !== null &&
                  day === dob.getDate() &&
                  monthPointer.getMonth() === dob.getMonth() &&
                  monthPointer.getFullYear() === dob.getFullYear();
                return (
                  <Pressable
                    key={`${day}-${index}`}
                    style={[
                      styles.calendarDay,
                      day === null && styles.calendarDayEmpty,
                      day !== null && isSelected && styles.calendarDaySelected,
                    ]}
                    disabled={day === null}
                    onPress={() => day !== null && handleSelectDate(day)}
                  >
                    <Text
                      style={[
                        styles.calendarDayText,
                        day !== null &&
                          isSelected &&
                          styles.calendarDayTextSelected,
                      ]}
                    >
                      {day ?? ""}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              style={[styles.modalItem, styles.modalClose]}
              onPress={() => setShowCalendar(false)}
            >
              <Text style={[styles.modalText, styles.modalCloseText]}>
                Close
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  flexContainer: {
    flex: 1,
  },
  container: {
    padding: 24,
    paddingBottom: 32,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    backgroundColor: "#FFFFFF",
  },
  disabledOpacity: {
    opacity: 0.5,
  },
  stepRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  stepItem: {
    flex: 1,
    alignItems: "center",
  },
  stepCircleActive: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
  },
  stepLine: {
    height: 2,
    backgroundColor: "#E5E7EB",
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 24,
  },
  buttonRow: {
    marginTop: 32,
  },
  loadingButton: {
    backgroundColor: "#34A853",
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 24,
  },
  modalContent: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 20,
    overflow: "hidden",
  },
  modalItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  modalText: {
    fontSize: 16,
    color: "#111827",
  },
  modalClose: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  modalCloseText: {
    color: "#6B7280",
  },
  calendarModal: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  calendarHeaderText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  calendarNav: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
  },
  dayNamesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  dayName: {
    flex: 1,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "500",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  calendarDay: {
    width: "14.28%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  calendarDayEmpty: {
    opacity: 0,
  },
  calendarDaySelected: {
    backgroundColor: "#34A853",
    borderRadius: 999,
  },
  calendarDayText: {
    color: "#111827",
  },
  calendarDayTextSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
