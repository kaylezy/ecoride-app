import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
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

const genders = ["Female", "Male", "Other"];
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

function formatDate(date: Date) {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export default function DriverFlow() {
  const router = useRouter();
  const [gender, setGender] = useState("Other");
  const [occupation, setOccupation] = useState("Driver");
  const [homeLocation, setHomeLocation] = useState("");
  const [officeLocation, setOfficeLocation] = useState("");
  const [dob, setDob] = useState(new Date(2003, 4, 1));
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showOccupationModal, setShowOccupationModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [monthPointer, setMonthPointer] = useState(new Date());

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

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <View style={styles.topRow}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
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

          <Pressable onPress={() => setShowGenderModal(true)}>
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

          <Pressable onPress={() => setShowCalendar(true)}>
            <TextInputField
              label="Date of Birth"
              value={formatDate(dob)}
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

          <Pressable onPress={() => setShowOccupationModal(true)}>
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
            suffix={
              <MaterialIcons name="location-on" size={22} color="#34A853" />
            }
          />

          <TextInputField
            label="Home / Office Location"
            value={officeLocation}
            onChangeText={setOfficeLocation}
            suffix={
              <MaterialIcons name="location-on" size={22} color="#34A853" />
            }
          />

          <View style={styles.buttonRow}>
            <CustomButton
              text="Continue"
              onPress={() => router.push("/driver-verification")}
            />
          </View>
        </View>
      </KeyboardAvoidingView>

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
    marginTop: -20,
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
    fontFamily: "semibold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 24,
  },
  buttonRow: {
    marginTop: 64,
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
    fontFamily: "regular",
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
    fontFamily: "semibold",
    fontSize: 16,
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
    fontFamily: "medium",
    fontSize: 12,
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
    fontFamily: "regular",
  },
  calendarDayTextSelected: {
    color: "#FFFFFF",
    fontFamily: "semibold",
  },
});
