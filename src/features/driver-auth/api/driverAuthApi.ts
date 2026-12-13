import { apiClient } from "../../../lib/axios";

export interface DriverRegisterPayload {
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role: "DRIVER";
}

export interface DriverRegisterResponse {
  success: boolean;
  message?: string;
  data?: {
    id?: string;
    email?: string;
    role?: string;
  };
}

export interface DriverLoginPayload {
  identifier: string;
  password: string;
}

export interface DriverLoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  accessToken?: string;
  user?: {
    id?: string;
    role?: string;
    [key: string]: unknown;
  };
  data?: {
    token?: string;
    accessToken?: string;
    user?: {
      id?: string;
      role?: string;
      [key: string]: unknown;
    };
  };
}

export const driverAuthApi = {
  register: async (
    payload: DriverRegisterPayload,
  ): Promise<DriverRegisterResponse> => {
    const response = await apiClient.post<DriverRegisterResponse>(
      "/auth/register",
      payload,
    );
    return response.data;
  },

  login: async (
    payload: DriverLoginPayload,
  ): Promise<DriverLoginResponse> => {
    const response = await apiClient.post<DriverLoginResponse>(
      "/auth/login",
      payload,
    );
    return response.data;
  },
};
