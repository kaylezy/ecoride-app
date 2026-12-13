import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  DriverLoginResponse,
  driverAuthApi,
} from "../api/driverAuthApi";
import { DriverLoginForm } from "../components/driver-login-form";

function getLoginData(response: DriverLoginResponse) {
  const data = response.data ?? response;
  return {
    token: data.token ?? data.accessToken,
    user: data.user,
  };
}

export default function DriverLoginScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (
    identifier: string,
    password: string,
    rememberMe: boolean,
  ) => {
    setLoading(true);
    try {
      const response = await driverAuthApi.login({ identifier, password });
      if (!response.success) {
        Alert.alert(
          "Login failed",
          response.message ||
            "Check your email, phone number or Driver ID and password.",
        );
        return;
      }

      const { token, user } = getLoginData(response);
      if (!token || !user) {
        Alert.alert(
          "Login failed",
          response.message || "The server returned an incomplete login response.",
        );
        return;
      }

      const role = user.role?.toUpperCase();
      if (role && role !== "DRIVER") {
        Alert.alert(
          "Driver account required",
          "This account is not registered as a driver.",
        );
        return;
      }

      await AsyncStorage.setItem("userToken", token);
      await AsyncStorage.setItem(
        "userData",
        JSON.stringify({ ...user, role: "DRIVER" }),
      );
      if (rememberMe) {
        await AsyncStorage.setItem("rememberedDriverId", identifier);
      } else {
        await AsyncStorage.removeItem("rememberedDriverId");
      }

      router.replace("/(driver-tabs)");
    } catch (error: unknown) {
      console.error("[DriverLoginScreen] Login failed:", error);
      const responseMessage =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof error.response === "object" &&
        error.response !== null &&
        "data" in error.response &&
        typeof error.response.data === "object" &&
        error.response.data !== null &&
        "message" in error.response.data &&
        typeof error.response.data.message === "string"
          ? error.response.data.message
          : undefined;
      const errorMessage =
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof error.message === "string"
          ? error.message
          : undefined;
      Alert.alert(
        "Login error",
        responseMessage || errorMessage || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.title}>Welcome</Text>
            <Text style={styles.titleAccent}>Back!</Text>
            <Text style={styles.subtitle}>
              Login and continue{"\n"}your journey.
            </Text>
          </View>
          <Image
            source={require("../../../../assets/images/login-img.png")}
            style={styles.heroImage}
            resizeMode="contain"
          />
        </View>

        <DriverLoginForm
          onLogin={handleLogin}
          onForgotPassword={() =>
            router.push({
              pathname: "/forgot-password",
              params: { authRole: "DRIVER" },
            })
          }
          onSignup={() => router.replace("/driver-auth/signup")}
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 22 },
  hero: {
    minHeight: 150,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  heroCopy: { flex: 1 },
  title: { fontFamily: "medium", fontSize: 32,  color: "#111827" },
  titleAccent: {
    fontFamily: "semibold",
    fontSize: 32,
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#374151",
    marginTop: 6,
  },
  heroImage: { width: "60%", height: 200 },
});
