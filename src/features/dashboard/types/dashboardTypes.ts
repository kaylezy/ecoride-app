export interface PassengerDashboardStats {
  rating?: string | number;
  rides?: number;
  walletBalance?: string;
  seatAvailability?: string;
}

export interface PassengerDashboardRide {
  route?: string;
  startTime?: string;
  time?: string;
  subtitle?: string;
  price?: string;
  ridersCount?: number;
  status?: string;
}

export interface PassengerDashboardData {
  heroTitle?: string;
  heroSubtitle?: string;
  searchPlaceholder?: string;
  stats?: PassengerDashboardStats;
  activeRide?: PassengerDashboardRide;
  upcomingTrips?: PassengerDashboardRide[];
  recommended?: PassengerDashboardRide[];
}

export interface PassengerDashboardResponse {
  success: boolean;
  message?: string;
  data?: PassengerDashboardData;
}

export interface PassengerProfile {
  id?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email?: string;
  avatarUrl?: string;
  rating?: number;
  rides?: number;
  spent?: string;
  saved?: string;
  phoneNumber?: string;
  homeLocation?: string;
  officeLocation?: string;
  dateOfBirth?: string;
  gender?: string;
  occupation?: string;
}

export interface PassengerProfileResponse {
  success: boolean;
  message?: string;
  data?: PassengerProfile;
}

export interface SavePassengerProfilePayload {
  gender: string;
  occupation: string;
  homeLocation: string;
  officeLocation: string;
  dateOfBirth: string;
}
