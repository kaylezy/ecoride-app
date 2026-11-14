import { Stack } from "expo-router";

/**
 * Legacy (tabs) group kept only as a redirect bridge to
 * /(passenger-tabs) or /(driver-tabs).
 */
export default function LegacyTabsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
}
