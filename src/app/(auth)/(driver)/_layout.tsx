import { Stack } from "expo-router";

export default function PassengerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="driver-role" />
      {/* <Stack.Screen name="driver-vehicle-inspection" /> */}
      <Stack.Screen name="driver-verification" />
      <Stack.Screen name="driver-review-submit" />
    </Stack>
  );
}
