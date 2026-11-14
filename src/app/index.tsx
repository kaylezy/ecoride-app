import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StatusBar, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getDashboardHref } from "../lib/roleRouting";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const token = await AsyncStorage.getItem("userToken");
      const savedUser = await AsyncStorage.getItem("userData");

      if (!token) {
        router.replace("./onboarding");
        return;
      }

      const savedRole = savedUser ? JSON.parse(savedUser)?.role : null;
      router.replace(getDashboardHref(savedRole));
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Image
        style={{ resizeMode: "cover", height: 259, width: 389 }}
        source={require("../../assets/images/Ecoride-Logo.png")}
      />
      <Image
        style={{ resizeMode: "cover", height: 339, width: 509 }}
        source={require("../../assets/images/bg-car-image.png")}
      />
      <Image
        style={{ resizeMode: "cover", height: 158, width: 502 }}
        source={require("../../assets/images/bg-green.png")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "white",
    paddingTop: 117,
  },
});
