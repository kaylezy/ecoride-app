// export interface RegisterPayload {
//   firstName: string;
//   lastName: string;
//   email: string;
//   phoneNumber: string;
//   password?: string;
// }

// export interface RegisterResponse {
//   success: boolean;
//   message: string;
//   data: {
//     id: string;
//     email: string;
//     role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
//     status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
//   };
// }

// export interface VerifyEmailPayload {
//   email: string;
//   code: string;
// }

// export interface VerifyEmailResponse {
//   success: boolean;
//   message: string;
// }

// export interface LoginPayload {
//   email?: string;
//   phone?: string;
//   password: string;
// }

// export interface LoginResponse {
//   success: boolean;
//   message: string;
//   data: {
//     token: string;
//     user: {
//       id: string;
//       role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
//       status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
//       firstName?: string;
//       lastName?: string;
//       name?: string;
//       email?: string;
//     };
//   };
// }

// export interface MeResponse {
//   success: boolean;
//   data: {
//     id: string;
//     role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
//     status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
//     firstName?: string;
//     lastName?: string;
//     name?: string;
//     email?: string;
//   };
// }

// export interface SelectRolePayload {
//   role: string;
// }

// export interface SelectRoleResponse {
//   success: boolean;
//   message: string;
// }

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role?: "UNASSIGNED" | "DRIVER" | "PASSENGER" | "CORPORATE";
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    email: string;
    role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
    status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
  };
}

export interface VerifyEmailPayload {
  email: string;
  code: string;
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
}

export interface LoginPayload {
  email?: string;
  phone?: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
    status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
    firstName?: string;
    lastName?: string;
    name?: string;
    email?: string;
  };
}

export interface MeResponse {
  success: boolean;
  data: {
    id: string;
    role: "UNASSIGNED" | "DRIVER" | "PASSENGER";
    status: "ACTIVE" | "SUSPENDED" | "DEACTIVATED";
    firstName?: string;
    lastName?: string;
    name?: string;
    email?: string;
  };
}

export interface SelectRolePayload {
  role: string;
}

export interface SelectRoleResponse {
  success: boolean;
  message: string;
}

// ------------------------------------
// Passenger API Response Types
// ------------------------------------

export interface CreatePassengerProfileResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface UploadPassengerDocumentsResponse {
  success: boolean;
  message: string;
  data?: any;
}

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
