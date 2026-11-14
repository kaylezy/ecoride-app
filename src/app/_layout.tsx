import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    regular: require("../../assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Regular.ttf"),
    bold: require("../../assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Bold.ttf"),
    semibold: require("../../assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-SemiBold.ttf"),
    light: require("../../assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Light.ttf"),
    medium: require("../../assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Medium.ttf"),
  });

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      {/* <Stack.Screen name="passenger-settings" /> */}
    </Stack>
  );
}
