import AsyncStorage from "@react-native-async-storage/async-storage";

const DRIVER_DASHBOARD_ACTIVITY_KEY = "driverDashboardActivity";

export interface DriverDashboardActivity {
  active: boolean;
  earnings: number;
  totalRides: number;
  completedRides: number;
  activeRideId: string | null;
}

export const EMPTY_DRIVER_DASHBOARD_ACTIVITY: DriverDashboardActivity = {
  active: false,
  earnings: 0,
  totalRides: 0,
  completedRides: 0,
  activeRideId: null,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function loadDriverDashboardActivity(): Promise<DriverDashboardActivity> {
  const savedActivity = await AsyncStorage.getItem(
    DRIVER_DASHBOARD_ACTIVITY_KEY,
  );
  if (!savedActivity) return EMPTY_DRIVER_DASHBOARD_ACTIVITY;

  const parsed: unknown = JSON.parse(savedActivity);
  if (
    !isRecord(parsed) ||
    typeof parsed.active !== "boolean" ||
    typeof parsed.earnings !== "number" ||
    typeof parsed.totalRides !== "number" ||
    typeof parsed.completedRides !== "number" ||
    (parsed.activeRideId !== undefined &&
      parsed.activeRideId !== null &&
      typeof parsed.activeRideId !== "string")
  ) {
    throw new Error("Saved driver dashboard activity is invalid.");
  }

  return {
    active: parsed.active,
    earnings: parsed.earnings,
    totalRides: parsed.totalRides,
    completedRides: parsed.completedRides,
    activeRideId:
      typeof parsed.activeRideId === "string" ? parsed.activeRideId : null,
  };
}

export async function saveDriverDashboardActivity(
  activity: DriverDashboardActivity,
) {
  await AsyncStorage.setItem(
    DRIVER_DASHBOARD_ACTIVITY_KEY,
    JSON.stringify(activity),
  );
}

export async function activateDriverRide(rideId: string) {
  const activity = await loadDriverDashboardActivity();
  const updatedActivity = {
    ...activity,
    active: true,
    activeRideId: rideId,
  };
  await saveDriverDashboardActivity(updatedActivity);
  return updatedActivity;
}

export async function completeDriverRide(rideId: string) {
  const activity = await loadDriverDashboardActivity();

  if (activity.activeRideId && activity.activeRideId !== rideId) {
    throw new Error("The selected ride is not the active driver ride.");
  }
  if (!activity.active && !activity.activeRideId) return activity;

  const updatedActivity = {
    ...activity,
    active: false,
    activeRideId: null,
    completedRides: activity.completedRides + 1,
  };
  await saveDriverDashboardActivity(updatedActivity);
  return updatedActivity;
}
