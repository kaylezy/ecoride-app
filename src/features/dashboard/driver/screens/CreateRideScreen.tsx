import CustomButton from "@/components/button";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CreateRideDepartureCard } from "../components/create-ride-departure-card";
import { CreateRideFareInput } from "../components/create-ride-fare-input";
import { CreateRideHeader } from "../components/create-ride-header";
import { CreateRidePaymentMethod } from "../components/create-ride-payment-method";
import { CreateRideRepeatRow } from "../components/create-ride-repeat-row";
import { CreateRideRouteCard } from "../components/create-ride-route-card";
import { CreateRideSeatsStepper } from "../components/create-ride-seats-stepper";
import { CreateRideSelectionSheet } from "../components/create-ride-selection-sheet";
import { CreateRideTypeToggle } from "../components/create-ride-type-toggle";
import { addUpcomingRide } from "../data/upcomingRides";
import { saveDriverDashboardActivity } from "../data/driverDashboardActivity";
import {
  CreateRideFormData,
  DEFAULT_CREATE_RIDE_FORM,
  formatDepartureDate,
  getLocalDateValue,
  REPEAT_DAY_OPTIONS,
  RepeatDay,
} from "../types/createRideTypes";

type SheetType = "time" | "repeat" | null;
type CreateRideStatus = "idle" | "loading" | "success";

const TIME_OPTIONS = Array.from({ length: 48 }, (_, index) => {
  const hour = String(Math.floor(index / 2)).padStart(2, "0");
  const minute = index % 2 === 0 ? "00" : "30";
  const value = `${hour}:${minute}`;
  return { label: value, value };
});

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDateFromValue(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export default function CreateRideScreen() {
  const router = useRouter();
  const [form, setForm] = useState<CreateRideFormData>(DEFAULT_CREATE_RIDE_FORM);
  const [activeSheet, setActiveSheet] = useState<SheetType>(null);
  const [isCalendarVisible, setCalendarVisible] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const date = getDateFromValue(DEFAULT_CREATE_RIDE_FORM.dateValue);
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const [submitting, setSubmitting] = useState(false);
  const [rideStatus, setRideStatus] = useState<CreateRideStatus>("idle");
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetCreateState = useCallback(() => {
    if (successTimerRef.current) {
      clearTimeout(successTimerRef.current);
      successTimerRef.current = null;
    }
    setRideStatus("idle");
    setSubmitting(false);
    setActiveSheet(null);
    setCalendarVisible(false);
    setForm(DEFAULT_CREATE_RIDE_FORM);
  }, []);

  useFocusEffect(
    useCallback(() => {
      resetCreateState();

      return () => {
        if (successTimerRef.current) {
          clearTimeout(successTimerRef.current);
          successTimerRef.current = null;
        }
      };
    }, [resetCreateState]),
  );

  const updateForm = <K extends keyof CreateRideFormData>(
    key: K,
    value: CreateRideFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const sheetConfig = useMemo(() => {
    switch (activeSheet) {
      case "time":
        return {
          title: "Select departure time",
          options: TIME_OPTIONS,
          selectedValue: form.timeLabel,
          multiSelect: false,
        };
      case "repeat":
        return {
          title: "Repeat on",
          options: REPEAT_DAY_OPTIONS.map((day) => ({
            label: day,
            value: day,
          })),
          selectedValue: undefined,
          multiSelect: true,
        };
      default:
        return null;
    }
  }, [activeSheet, form.timeLabel]);

  const handleSheetSelect = (value: string) => {
    if (!activeSheet) return;

    if (activeSheet === "time") {
      updateForm("timeLabel", value);
      setActiveSheet(null);
      return;
    }
    if (activeSheet === "repeat") {
      const day = value as RepeatDay;
      const exists = form.repeatDays.includes(day);
      updateForm(
        "repeatDays",
        exists
          ? form.repeatDays.filter((item) => item !== day)
          : [...form.repeatDays, day],
      );
    }
  };

  const handleCreateRide = async () => {
    const pickup = form.from.trim();
    const destination = form.to.trim();
    if (!pickup || !destination) {
      Alert.alert("Missing route", "Please enter both pickup and destination.");
      return;
    }
    if (pickup.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
      Alert.alert("Invalid route", "Pickup and destination cannot be the same.");
      return;
    }
    if (!form.farePerSeat.trim()) {
      Alert.alert("Missing fare", "Please enter the fare per seat.");
      return;
    }

    setSubmitting(true);
    setRideStatus("loading");
    try {
      const getLocationParts = (location: string) => {
        const separatorIndex = location.lastIndexOf(",");
        if (separatorIndex < 0) {
          return { area: location, city: "" };
        }
        return {
          area: location.slice(0, separatorIndex).trim(),
          city: location.slice(separatorIndex + 1).trim(),
        };
      };
      const getDateFilterTags = () => {
        const selectedDate = getDateFromValue(form.dateValue);
        const today = new Date();
        const startOfToday = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate(),
        );
        const daysFromToday = Math.round(
          (Date.UTC(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate(),
          ) -
            Date.UTC(
              startOfToday.getFullYear(),
              startOfToday.getMonth(),
              startOfToday.getDate(),
            )) /
            86_400_000,
        );

        if (daysFromToday === 0) return ["all", "today"] as const;
        if (daysFromToday === 1) return ["all", "tomorrow"] as const;
        return ["all", "next_week"] as const;
      };
      const pickupLocation = getLocationParts(pickup);
      const destinationLocation = getLocationParts(destination);
      const fare = Number(form.farePerSeat.replace(/[^\d.]/g, ""));
      const createdRide = {
        id: `created-${Date.now()}`,
        fromArea: pickupLocation.area,
        fromCity: pickupLocation.city,
        toArea: destinationLocation.area,
        toCity: destinationLocation.city,
        expiredTime: "—",
        status: "Upcoming" as const,
        seats: form.seats,
        repeatRide: !form.isOneWay,
        estTime: "—",
        fareFee: `₦ ${fare.toLocaleString("en-NG")}`,
        filterTags: [...getDateFilterTags()],
        departureDate: form.dateLabel,
        departureTime: form.timeLabel,
        distance: "—",
        passengersBooked: 0,
        availableSeats: form.seats,
        passengers: [],
      };

      await addUpcomingRide(createdRide);
      await saveDriverDashboardActivity({
        active: true,
        earnings: 124000,
        totalRides: 10,
        completedRides: 5,
        activeRideId: createdRide.id,
      });
      successTimerRef.current = setTimeout(() => {
        setRideStatus("success");
        successTimerRef.current = null;
      }, 1200);
    } catch (error) {
      console.error("[CreateRideScreen] Failed to create ride:", error);
      resetCreateState();
      Alert.alert("Unable to create ride", "Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const openCalendar = () => {
    const selectedDate = getDateFromValue(form.dateValue);
    setCalendarMonth(
      new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
    );
    setCalendarVisible(true);
  };

  const selectDate = (day: number) => {
    const selectedDate = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day,
    );
    updateForm("dateValue", getLocalDateValue(selectedDate));
    updateForm("dateLabel", formatDepartureDate(selectedDate));
    setCalendarVisible(false);
  };

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      1,
    ).getDay();
    const daysInMonth = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth() + 1,
      0,
    ).getDate();
    return [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ];
  }, [calendarMonth]);

  const todayValue = getLocalDateValue(new Date());
  const selectedDateValue = form.dateValue;

  if (rideStatus === "loading") {
    return (
      <SafeAreaView style={styles.statusSafeArea} edges={["top", "left", "right"]}>
        <View style={styles.statusHeader}>
          <TouchableOpacity
            style={styles.statusBackButton}
            onPress={resetCreateState}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size={44} color="#34A853" />
        </View>
      </SafeAreaView>
    );
  }

  if (rideStatus === "success") {
    return (
      <SafeAreaView style={styles.statusSafeArea} edges={["top", "left", "right"]}>
        <View style={styles.successHeader}>
          <TouchableOpacity
            style={styles.statusBackButton}
            onPress={resetCreateState}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.successHeaderTitle}>Create Trip</Text>
          <TouchableOpacity
            style={styles.statusNotificationButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={20} color="#34A853" />
          </TouchableOpacity>
        </View>
        <View style={styles.successContainer}>
          <View style={styles.successCheckOuter}>
            <View style={styles.successCheckInner}>
              <Ionicons name="checkmark" size={48} color="#FFFFFF" />
            </View>
          </View>
          <Text style={styles.successTitle}>Ride created{"\n"}successfully</Text>
        </View>
        <View style={styles.successFooter}>
          <TouchableOpacity
            style={styles.dashboardButton}
            onPress={() => router.replace("/(driver-tabs)" as any)}
            accessibilityRole="button"
          >
            <Text style={styles.dashboardButtonText}>Go to dashboard</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          <CreateRideHeader
            onBack={() => router.replace("/(driver-tabs)" as any)}
            onNotifications={() => router.push("/notifications")}
          />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <CreateRideRouteCard
              from={form.from}
              to={form.to}
              onChangeFrom={(value) => updateForm("from", value)}
              onChangeTo={(value) => updateForm("to", value)}
            />

            <CreateRideDepartureCard
              dateLabel={form.dateLabel}
              timeLabel={form.timeLabel}
              onPressDate={openCalendar}
              onPressTime={() => setActiveSheet("time")}
            />

            <CreateRideTypeToggle
              isOneWay={form.isOneWay}
              onChange={(value) => updateForm("isOneWay", value)}
            />

            <CreateRideRepeatRow
              selectedDays={form.repeatDays}
              onPress={() => setActiveSheet("repeat")}
            />

            <CreateRideSeatsStepper
              seats={form.seats}
              onChange={(value) => updateForm("seats", value)}
            />

            <CreateRideFareInput
              value={form.farePerSeat}
              onChange={(value) => updateForm("farePerSeat", value)}
            />

            <CreateRidePaymentMethod
              value={form.paymentMethod}
              onChange={(value) => updateForm("paymentMethod", value)}
            />
          </ScrollView>

          <View style={styles.footer}>
            <CustomButton
              text={submitting ? "Creating..." : "Create Ride"}
              onPress={handleCreateRide}
              disabled={submitting}
              style={styles.createButton}
            />
          </View>
        </View>
      </KeyboardAvoidingView>

      {sheetConfig ? (
        <CreateRideSelectionSheet
          visible={!!activeSheet}
          title={sheetConfig.title}
          options={sheetConfig.options}
          selectedValue={sheetConfig.selectedValue}
          multiSelect={sheetConfig.multiSelect}
          multiSelectValues={form.repeatDays}
          onClose={() => setActiveSheet(null)}
          onSelect={handleSheetSelect}
        />
      ) : null}
      <Modal
        visible={isCalendarVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarVisible(false)}
      >
        <View style={styles.calendarOverlay}>
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarTitle}>Select departure date</Text>
              <TouchableOpacity
                onPress={() => setCalendarVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close calendar"
              >
                <Ionicons name="close" size={22} color="#6B7280" />
              </TouchableOpacity>
            </View>
            <View style={styles.monthHeader}>
              <TouchableOpacity
                onPress={() =>
                  setCalendarMonth(
                    (month) =>
                      new Date(month.getFullYear(), month.getMonth() - 1, 1),
                  )
                }
                disabled={
                  calendarMonth.getFullYear() === new Date().getFullYear() &&
                  calendarMonth.getMonth() === new Date().getMonth()
                }
                accessibilityRole="button"
                accessibilityLabel="Previous month"
              >
                <Ionicons name="chevron-back" size={20} color="#34A853" />
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {calendarMonth.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setCalendarMonth(
                    (month) =>
                      new Date(month.getFullYear(), month.getMonth() + 1, 1),
                  )
                }
                accessibilityRole="button"
                accessibilityLabel="Next month"
              >
                <Ionicons name="chevron-forward" size={20} color="#34A853" />
              </TouchableOpacity>
            </View>
            <View style={styles.calendarGrid}>
              {WEEKDAYS.map((day) => (
                <Text key={day} style={styles.weekday}>
                  {day}
                </Text>
              ))}
              {calendarCells.map((day, index) => {
                if (day === null) {
                  return (
                    <View
                      key={`empty-${index}`}
                      style={styles.calendarCell}
                    />
                  );
                }
                const dateValue = getLocalDateValue(
                  new Date(
                    calendarMonth.getFullYear(),
                    calendarMonth.getMonth(),
                    day,
                  ),
                );
                const isPast = dateValue < todayValue;
                const isSelected = dateValue === selectedDateValue;
                return (
                  <TouchableOpacity
                    key={dateValue}
                    style={[
                      styles.calendarCell,
                      isSelected && styles.selectedCalendarCell,
                    ]}
                    onPress={() => selectDate(day)}
                    disabled={isPast}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: isSelected,
                      disabled: isPast,
                    }}
                    accessibilityLabel={new Date(
                      calendarMonth.getFullYear(),
                      calendarMonth.getMonth(),
                      day,
                    ).toLocaleDateString()}
                  >
                    <Text
                      style={[
                        styles.calendarDay,
                        isPast && styles.disabledCalendarDay,
                        isSelected && styles.selectedCalendarDay,
                      ]}
                    >
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FEF5",
  },
  statusSafeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  statusHeader: {
    height: 64,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  statusBackButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F7F6",
    alignItems: "center",
    justifyContent: "center",
  },
  statusNotificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F7F6",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  successHeader: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  successHeaderTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 40,
  },
  successCheckOuter: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 2,
    borderColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  successCheckInner: {
    width: 154,
    height: 154,
    borderRadius: 77,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  successTitle: {
    fontFamily: "bold",
    fontSize: 22,
    lineHeight: 30,
    color: "#111827",
    textAlign: "center",
    marginTop: 26,
  },
  successFooter: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === "ios" ? 28 : 20,
  },
  dashboardButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  dashboardButtonText: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  calendarOverlay: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.35)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  calendarCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  calendarTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
  },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 12,
  },
  monthTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  weekday: {
    width: "14.2857%",
    textAlign: "center",
    fontFamily: "medium",
    fontSize: 11,
    color: "#6B7280",
    paddingVertical: 8,
  },
  calendarCell: {
    width: "14.2857%",
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedCalendarCell: {
    backgroundColor: "#34A853",
    borderRadius: 20,
  },
  calendarDay: {
    fontFamily: "medium",
    fontSize: 13,
    color: "#111827",
  },
  disabledCalendarDay: { color: "#D1D5DB" },
  selectedCalendarDay: { color: "#FFFFFF" },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  footer: {
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 8 : 12,
  },
  createButton: {
    width: "100%",
    borderRadius: 28,
  },
});
