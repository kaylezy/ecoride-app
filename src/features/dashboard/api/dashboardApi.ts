import { apiClient } from "../../../lib/axios";
import {
  PassengerDashboardResponse,
  PassengerProfileResponse,
  SavePassengerProfilePayload,
} from "../types/dashboardTypes";

export const dashboardApi = {
  getPassengerDashboard: async (): Promise<PassengerDashboardResponse> => {
    const response = await apiClient.get<PassengerDashboardResponse>(
      "/dashboard/passenger",
    );
    return response.data;
  },

  getPassengerProfile: async (): Promise<PassengerProfileResponse> => {
    const response = await apiClient.get<PassengerProfileResponse>(
      "/passengers/profile",
    );
    return response.data;
  },

  savePassengerProfile: async (
    data: SavePassengerProfilePayload,
  ): Promise<PassengerProfileResponse> => {
    const response = await apiClient.post<PassengerProfileResponse>(
      "/passengers/profile",
      data,
    );
    return response.data;
  },
};
