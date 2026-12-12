import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomButton from "@/components/button";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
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
import {
  CreateRideFormData,
  DEFAULT_CREATE_RIDE_FORM,
  REPEAT_DAY_OPTIONS,
  RepeatDay,
} from "../types/createRideTypes";

type SheetType = "from" | "to" | "date" | "time" | "repeat" | null;
type CreateRideStatus = "idle" | "loading" | "success";

const LOCATION_OPTIONS = [
  { label: "Lekki Phase 1, Lagos", value: "Lekki Phase 1, Lagos" },
  { label: "Victoria Island, Lagos", value: "Victoria Island, Lagos" },
  { label: "Ikeja, Lagos", value: "Ikeja, Lagos" },
  { label: "Yaba, Lagos", value: "Yaba, Lagos" },
  { label: "Ajah, Lagos", value: "Ajah, Lagos" },
  { label: "Ojodu Berger, Lagos", value: "Ojodu Berger, Lagos" },
];

const DATE_OPTIONS = [
  { label: "Today, May 20", value: "Today, May 20" },
  { label: "Tomorrow, May 21", value: "Tomorrow, May 21" },
  { label: "Thursday, May 22", value: "Thursday, May 22" },
  { label: "Friday, May 23", value: "Friday, May 23" },
];

const TIME_OPTIONS = [
  { label: "07:00 AM", value: "07:00 AM" },
  { label: "07:30 AM", value: "07:30 AM" },
  { label: "08:00 AM", value: "08:00 AM" },
  { label: "09:00 AM", value: "09:00 AM" },
  { label: "10:30 AM", value: "10:30 AM" },
  { label: "05:00 PM", value: "05:00 PM" },
];

export default function CreateRideScreen() {
  const router = useRouter();
  const [form, setForm] = useState<CreateRideFormData>(DEFAULT_CREATE_RIDE_FORM);
  const [activeSheet, setActiveSheet] = useState<SheetType>(null);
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
      case "from":
        return {
          title: "Select pickup",
          options: LOCATION_OPTIONS,
          selectedValue: form.from,
          multiSelect: false,
        };
      case "to":
        return {
          title: "Select destination",
          options: LOCATION_OPTIONS,
          selectedValue: form.to,
          multiSelect: false,
        };
      case "date":
        return {
          title: "Select date",
          options: DATE_OPTIONS,
          selectedValue: form.dateLabel,
          multiSelect: false,
        };
      case "time":
        return {
          title: "Select time",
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
  }, [activeSheet, form.from, form.to, form.dateLabel, form.timeLabel]);

  const handleSheetSelect = (value: string) => {
    if (!activeSheet) return;

    if (activeSheet === "from") {
      updateForm("from", value);
      setActiveSheet(null);
      return;
    }
    if (activeSheet === "to") {
      updateForm("to", value);
      setActiveSheet(null);
      return;
    }
    if (activeSheet === "date") {
      updateForm("dateLabel", value);
      setActiveSheet(null);
      return;
    }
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
    if (!form.from || !form.to) {
      Alert.alert("Missing route", "Please select both From and To locations.");
      return;
    }
    if (form.from === form.to) {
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
      await AsyncStorage.setItem(
        "driverDashboardActivity",
        JSON.stringify({
          active: true,
          earnings: 124000,
          totalRides: 10,
          completedRides: 5,
        }),
      );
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
              onPressFrom={() => setActiveSheet("from")}
              onPressTo={() => setActiveSheet("to")}
            />

            <CreateRideDepartureCard
              dateLabel={form.dateLabel}
              timeLabel={form.timeLabel}
              onPressDate={() => setActiveSheet("date")}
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
