export type UpcomingRideFilter = "all" | "today" | "tomorrow" | "next_week";

export type UpcomingRideStatus = "Confirmed" | "Upcoming" | "Cancelled";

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
}

export interface UpcomingRideSummary {
  ridesToday: number;
  totalEarning: string;
}
