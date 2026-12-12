import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";

export const clearAuthSession = async () => {
  try {
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("userData");
  } catch (error) {
    console.error("[Axios] Failed to clear auth session:", error);
  }
};

export const apiClient = axios.create({
  baseURL: "https://ecoride-backend-0ll4.onrender.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`; //
      }
    } catch (error) {
      // Log any AsyncStorage access errors to the console
      console.error("[Axios Request Interceptor] AsyncStorage error:", error);
    }
    return config;
  },
  (error) => {
    // Log request setup errors
    console.error("[Axios Request Interceptor] Request error:", error);
    return Promise.reject(error);
  },
);

// Response error interceptor for global API error logging
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "";

    const isAuthFailure =
      status === 401 ||
      status === 403 ||
      /jwt expired|invalid token|token expired|unauthorized/i.test(
        String(message),
      );
    const isPublicAuthRequest = /\/auth\/(login|register)\/?$/.test(
      error.config?.url ?? "",
    );

    if (isAuthFailure && !isPublicAuthRequest) {
      await clearAuthSession();
      try {
        router.replace("/login");
      } catch (routeError) {
        console.warn("[Axios] Redirect to login failed:", routeError);
      }

      console.error(
        `[Axios Response Error] ${error.config?.method?.toUpperCase()} ${error.config?.url} -> ${status}`,
        {
          status,
          data: error.response?.data,
          message,
        },
      );
      return Promise.reject(error);
    }

    if (error.request) {
      console.error(
        "[Axios Response Error] No response received for request:",
        error.request,
      );
    } else {
      console.error(
        "[Axios Response Error] Request setup error:",
        error.message,
      );
    }

    return Promise.reject(error);
  },
);
