// import { apiClient } from "../../../lib/axios";
// import {
//   LoginPayload,
//   LoginResponse,
//   MeResponse,
//   RegisterPayload,
//   RegisterResponse,
//   SelectRolePayload,
//   SelectRoleResponse,
//   VerifyEmailPayload,
//   VerifyEmailResponse,
// } from "../types/types";

// type FallbackEndpoint = {
//   path: string;
//   method: "post" | "get";
// };

// const requestWithFallback = async <T>(
//   endpoints: FallbackEndpoint[],
//   payload: unknown,
// ): Promise<T> => {
//   let lastError: unknown;

//   for (const endpoint of endpoints) {
//     try {
//       const response =
//         endpoint.method === "get"
//           ? await apiClient.get<T>(endpoint.path, {
//               params: payload as Record<string, unknown>,
//             })
//           : await apiClient.post<T>(endpoint.path, payload);
//       return response.data;
//     } catch (error) {
//       lastError = error;
//       const status = (error as { response?: { status?: number } })?.response
//         ?.status;
//       // Log each endpoint attempt to the console for debugging
//       console.error(
//         `[apiClient] requestWithFallback ${endpoint.method.toUpperCase()} ${endpoint.path} failed with status ${status ?? "unknown"}`,
//         error,
//       );
//       if (status === 404) {
//         continue;
//       }
//       throw error;
//     }
//   }

//   console.error(
//     "[apiClient] requestWithFallback exhausted all endpoints:",
//     lastError,
//   );
//   throw lastError;
// };

// export const authApi = {
//   register: async (payload: RegisterPayload): Promise<RegisterResponse> => {
//     const response = await apiClient.post<RegisterResponse>(
//       "/auth/register",
//       payload,
//     );
//     return response.data;
//   },

//   verifyEmail: async (
//     payload: VerifyEmailPayload,
//   ): Promise<VerifyEmailResponse> => {
//     return requestWithFallback<VerifyEmailResponse>(
//       [{ path: "/otp/verify-email", method: "post" }],
//       payload,
//     );
//   },

//   login: async (payload: LoginPayload): Promise<LoginResponse> => {
//     const response = await apiClient.post<LoginResponse>(
//       "/auth/login",
//       payload,
//     );
//     return response.data;
//   },

//   getMe: async (): Promise<MeResponse> => {
//     const response = await apiClient.get<MeResponse>("/auth/me");
//     return response.data;
//   },

//   selectRole: async (
//     payload: SelectRolePayload,
//   ): Promise<SelectRoleResponse> => {
//     const response = await apiClient.patch<SelectRoleResponse>(
//       "/auth/select-role",
//       payload,
//     );
//     return response.data;
//   },
// };

import { apiClient } from "../../../lib/axios";
import {
  LoginPayload,
  LoginResponse,
  MeResponse,
  PassengerDashboardResponse,
  RegisterPayload,
  RegisterResponse,
  SelectRolePayload,
  SelectRoleResponse,
  UploadPassengerDocumentsResponse,
  VerifyEmailPayload,
  VerifyEmailResponse,
} from "../types/types";

type FallbackEndpoint = {
  path: string;
  method: "post" | "get";
};

const requestWithFallback = async <T>(
  endpoints: FallbackEndpoint[],
  payload: unknown,
): Promise<T> => {
  let lastError: unknown;

  for (const endpoint of endpoints) {
    try {
      const response =
        endpoint.method === "get"
          ? await apiClient.get<T>(endpoint.path, {
              params: payload as Record<string, unknown>,
            })
          : await apiClient.post<T>(endpoint.path, payload);
      return response.data;
    } catch (error) {
      lastError = error;
      const status = (error as { response?: { status?: number } })?.response
        ?.status;
      console.error(
        `[apiClient] requestWithFallback ${endpoint.method.toUpperCase()} ${endpoint.path} failed with status ${status ?? "unknown"}`,
        error,
      );
      if (status === 404) {
        continue;
      }
      throw error;
    }
  }

  console.error(
    "[apiClient] requestWithFallback exhausted all endpoints:",
    lastError,
  );
  throw lastError;
};

export const authApi = {
  register: async (payload: RegisterPayload): Promise<RegisterResponse> => {
    const response = await apiClient.post<RegisterResponse>(
      "/auth/register",
      payload,
    );
    return response.data;
  },

  verifyEmail: async (
    payload: VerifyEmailPayload,
  ): Promise<VerifyEmailResponse> => {
    return requestWithFallback<VerifyEmailResponse>(
      [{ path: "/otp/verify-email", method: "post" }],
      payload,
    );
  },

  resendEmailVerificationCode: async (
    payload: { email: string },
  ): Promise<VerifyEmailResponse> => {
    return requestWithFallback<VerifyEmailResponse>(
      [{ path: "/otp/verify-email", method: "post" }],
      payload,
    );
  },

  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>(
      "/auth/login",
      payload,
    );
    return response.data;
  },

  getMe: async (): Promise<MeResponse | null> => {
    try {
      const response = await apiClient.get<MeResponse>("/auth/me");
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },

  selectRole: async (
    payload: SelectRolePayload,
  ): Promise<SelectRoleResponse> => {
    const response = await apiClient.patch<SelectRoleResponse>(
      "/auth/select-role",
      payload,
    );
    return response.data;
  },

  getPassengerDashboard: async (): Promise<PassengerDashboardResponse> => {
    const response = await apiClient.get<PassengerDashboardResponse>(
      "/dashboard/passenger",
    );
    return response.data;
  },

  // Upload Passenger Documents: POST /passengers/documents (multipart/form-data)
  savePassengerProfile: async (data: {
    gender: string;
    occupation: string;
    homeLocation: string;
    officeLocation: string;
    dateOfBirth: string;
  }) => {
    const response = await apiClient.post("/passengers/profile", data);
    return response.data;
  },

  uploadPassengerDocuments: async (
    formData: FormData,
  ): Promise<UploadPassengerDocumentsResponse> => {
    const response = await apiClient.post<UploadPassengerDocumentsResponse>(
      "/passenger-documents",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );
    return response.data;
  },
};
