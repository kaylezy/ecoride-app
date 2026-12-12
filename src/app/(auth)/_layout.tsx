import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="email-verification" />
      <Stack.Screen name="new-password" />
      <Stack.Screen name="password-reset-complete" />
      <Stack.Screen name="verification" />
      <Stack.Screen name="verification-complete" />
      <Stack.Screen name="choose-role" />
      <Stack.Screen name="driver-auth" />
    </Stack>
  );
}
