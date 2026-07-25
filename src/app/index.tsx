import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("./onboarding"); //
    }, 5000); //

    return () => clearTimeout(timer);
  }, [navigation]);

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
