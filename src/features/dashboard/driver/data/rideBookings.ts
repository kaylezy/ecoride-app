import { RideRequest, RideRequestStatus } from "../types/rideRequestTypes";
import { UPCOMING_RIDES } from "./upcomingRides";

export const INITIAL_RIDE_REQUESTS: RideRequest[] = UPCOMING_RIDES.flatMap(
  (ride) =>
    ride.passengers.map((passenger) => ({
      id: `${ride.id}-${passenger.id}`,
      rideId: ride.id,
      passengerName: passenger.name,
      passengerLocation: `${ride.fromArea}, ${ride.fromCity}`,
      pickup: ride.fromArea,
      destination: ride.toArea,
      departureDate: ride.departureDate,
      departureTime: passenger.pickupTime,
      passengerCount: ride.passengersBooked,
      repeatRide: ride.repeatRide,
      estTime: ride.estTime,
      fare: ride.fareFee,
      rating: passenger.rating ?? 4.8,
      avatar: passenger.avatar,
      phoneNumber: passenger.phoneNumber,
      status: passenger.bookingStatus ?? "pending",
    })),
);

let rideRequests = INITIAL_RIDE_REQUESTS;

export function getRideRequests() {
  return rideRequests;
}

export function updateRideRequestStatus(
  requestId: string,
  status: RideRequestStatus,
) {
  rideRequests = rideRequests.map((request) =>
    request.id === requestId ? { ...request, status } : request,
  );
}
