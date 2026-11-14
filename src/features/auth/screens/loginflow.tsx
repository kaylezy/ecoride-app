import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import {
  getDashboardHref,
  normalizeRole,
} from "../../../lib/roleRouting";
import { authApi } from "../api/apiClient";
import LoginForm from "../components/loginform";

const LoginFlow = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (payload: {
    email?: string;
    phone?: string;
    password: string;
  }) => {
    setLoading(true);
    try {
      const response = await authApi.login(payload);
      console.log("[LoginFlow] login response:", response);

      const loginResponseData = (response as any).data ?? response;
      const token = loginResponseData?.token;
      const user = loginResponseData?.user;

      if (response.success && token && user) {
        await AsyncStorage.setItem("userToken", token);
        await AsyncStorage.setItem("userData", JSON.stringify(user));

        const normalizedRole = normalizeRole(user?.role);
        const needsRoleSelection =
          !normalizedRole || normalizedRole === "UNASSIGNED";

        if (needsRoleSelection) {
          console.log("[LoginFlow] routing to choose-role");
          router.replace("/choose-role");
        } else {
          console.log(
            "[LoginFlow] routing to dashboard for role:",
            normalizedRole,
          );
          router.replace(getDashboardHref(normalizedRole));
        }
      } else {
        console.log(
          "[LoginFlow] login failed due missing token/user",
          response,
        );
        Alert.alert("Login Failed", response.message || "Invalid credentials.");
      }
    } catch (error: any) {
      console.error("[LoginFlow] Login request failed:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please check your credentials and try again.";
      Alert.alert("Login Error", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.welcome}>Welcome</Text>
          <Text style={styles.welcomeAccent}>Back!</Text>
          <Text style={styles.subtitle}>
            Login and continue {"\n"} your journey.
          </Text>
        </View>
        <Image
          source={require("../../../../assets/images/login-img.png")}
          style={styles.heroImage}
        />
      </View>

      <LoginForm
        onLogin={handleLogin}
        onForgotPassword={() => router.push("/forgot-password" as any)}
        onSignup={() => router.push("/signup" as any)}
        loading={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    gap: 10,
  },
  welcome: {
    fontFamily: "medium",
    fontSize: 32,
    color: "#111827",
  },
  welcomeAccent: {
    fontFamily: "semibold",
    fontSize: 32,
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#111827",
    marginTop: 6,
  },
  heroImage: {
    width: 239,
    height: 159,
    resizeMode: "contain",
  },
});

export default LoginFlow;
