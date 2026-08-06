import { Stack } from "expo-router";

export default function PassengerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="passenger-role" />
      <Stack.Screen name="verification-role" />
      <Stack.Screen name="welcome-onboard" />
    </Stack>
  );
}
