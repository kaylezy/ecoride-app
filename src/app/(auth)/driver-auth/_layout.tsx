import { Stack } from "expo-router";

export default function DriverAuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="signup" />
      <Stack.Screen name="login" />
    </Stack>
  );
}
