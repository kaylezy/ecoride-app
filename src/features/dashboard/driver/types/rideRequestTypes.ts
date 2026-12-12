export type RideRequestStatus = "pending" | "confirmed" | "declined";

export interface RideRequest {
  id: string;
  rideId: string;
  passengerName: string;
  passengerLocation: string;
  pickup: string;
  destination: string;
  departureDate: string;
  departureTime: string;
  passengerCount: number;
  repeatRide: boolean;
  estTime: string;
  fare: string;
  rating: number;
  avatar?: string;
  phoneNumber?: string;
  status: RideRequestStatus;
}
