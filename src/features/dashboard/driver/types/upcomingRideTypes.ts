export type UpcomingRideFilter = "all" | "today" | "tomorrow" | "next_week";

export type UpcomingRideStatus =
  | "Confirmed"
  | "Upcoming"
  | "Cancelled"
  | "Completed";

export interface UpcomingRidePassenger {
  id: string;
  name: string;
  pickupTime: string;
  avatar?: string;
  phoneNumber?: string;
  rating?: number;
  bookingStatus?: "pending" | "confirmed" | "declined";
}

export interface UpcomingRideItem {
  id: string;
  fromArea: string;
  fromCity: string;
  toArea: string;
  toCity: string;
  expiredTime: string;
  status: UpcomingRideStatus;
  seats: number;
  repeatRide: boolean;
  estTime: string;
  fareFee: string;
  filterTags: UpcomingRideFilter[];
  departureDate: string;
  departureTime: string;
  distance: string;
  passengersBooked: number;
  availableSeats: number;
  cancellationReason?: string;
  cancellationDetails?: string;
  passengers: UpcomingRidePassenger[];
}

export interface UpcomingRideSummary {
  ridesToday: number;
  totalEarning: string;
}
