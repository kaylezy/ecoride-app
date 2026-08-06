import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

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
  (error) => {
    if (error.response) {
      // The request was made and the server responded with a non-2xx status
      console.error(
        `[Axios Response Error] ${error.config?.method?.toUpperCase()} ${error.config?.url} -> ${error.response.status}`,
        {
          status: error.response.status,
          data: error.response.data,
        },
      );
    } else if (error.request) {
      // The request was made but no response was received
      console.error(
        "[Axios Response Error] No response received for request:",
        error.request,
      );
    } else {
      // Something happened in setting up the request
      console.error(
        "[Axios Response Error] Request setup error:",
        error.message,
      );
    }
    return Promise.reject(error);
  },
);
