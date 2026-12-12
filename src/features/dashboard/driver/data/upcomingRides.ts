import {
  UpcomingRideItem,
  UpcomingRideSummary,
} from "../types/upcomingRideTypes";

export const UPCOMING_RIDE_SUMMARY: UpcomingRideSummary = {
  ridesToday: 2,
  totalEarning: "₦ 4,800.00",
};

export const UPCOMING_RIDES: UpcomingRideItem[] = [
  {
    id: "1",
    fromArea: "Lekki Phase 1",
    fromCity: "Lagos",
    toArea: "Victoria Island",
    toCity: "Lagos",
    expiredTime: "00:54",
    status: "Confirmed",
    seats: 4,
    repeatRide: true,
    estTime: "30 min",
    fareFee: "₦ 1,200",
    filterTags: ["all", "today"],
    departureDate: "Tuesday 26 May 2026",
    departureTime: "07:30 AM",
    distance: "14.6 km",
    passengersBooked: 3,
    availableSeats: 1,
    passengers: [
      {
        id: "adeola",
        name: "Adeola S.",
        pickupTime: "7:30 AM",
        rating: 4.8,
        bookingStatus: "pending",
      },
      {
        id: "taiwo",
        name: "Taiwo S.",
        pickupTime: "7:30 AM",
        rating: 4.9,
        bookingStatus: "pending",
      },
      {
        id: "bisola",
        name: "Bisola S.",
        pickupTime: "7:30 AM",
        rating: 4.9,
        bookingStatus: "pending",
      },
    ],
  },
  {
    id: "2",
    fromArea: "Ajah",
    fromCity: "Lagos",
    toArea: "Ojodu Berger",
    toCity: "Lagos",
    expiredTime: "02:54",
    status: "Confirmed",
    seats: 4,
    repeatRide: false,
    estTime: "1 hr",
    fareFee: "₦ 2,200",
    filterTags: ["all", "today"],
    departureDate: "Tuesday 26 May 2026",
    departureTime: "10:30 AM",
    distance: "28 km",
    passengersBooked: 2,
    availableSeats: 2,
    passengers: [
      {
        id: "chidi",
        name: "Chidi A.",
        pickupTime: "10:30 AM",
        rating: 4.7,
        bookingStatus: "confirmed",
      },
      {
        id: "femi",
        name: "Femi O.",
        pickupTime: "10:30 AM",
        rating: 4.6,
        bookingStatus: "declined",
      },
    ],
  },
  {
    id: "3",
    fromArea: "Ikeja",
    fromCity: "Lagos",
    toArea: "Yaba",
    toCity: "Lagos",
    expiredTime: "04:20",
    status: "Upcoming",
    seats: 3,
    repeatRide: true,
    estTime: "35 mins",
    fareFee: "₦ 1,500",
    filterTags: ["all", "tomorrow"],
    departureDate: "Wednesday 27 May 2026",
    departureTime: "08:00 AM",
    distance: "11.2 km",
    passengersBooked: 1,
    availableSeats: 2,
    passengers: [
      {
        id: "zainab",
        name: "Zainab M.",
        pickupTime: "8:00 AM",
        rating: 4.8,
        bookingStatus: "pending",
      },
    ],
  },
  {
    id: "4",
    fromArea: "Surulere",
    fromCity: "Lagos",
    toArea: "Victoria Island",
    toCity: "Lagos",
    expiredTime: "06:10",
    status: "Confirmed",
    seats: 5,
    repeatRide: false,
    estTime: "50 mins",
    fareFee: "₦ 1,800",
    filterTags: ["all", "next_week"],
    departureDate: "Monday 1 June 2026",
    departureTime: "09:00 AM",
    distance: "18.4 km",
    passengersBooked: 3,
    availableSeats: 2,
    passengers: [
      {
        id: "tunde",
        name: "Tunde K.",
        pickupTime: "9:00 AM",
        rating: 4.9,
        bookingStatus: "confirmed",
      },
      {
        id: "kemi",
        name: "Kemi O.",
        pickupTime: "9:00 AM",
        rating: 4.8,
        bookingStatus: "declined",
      },
      {
        id: "sade",
        name: "Sade A.",
        pickupTime: "9:00 AM",
        rating: 4.7,
        bookingStatus: "confirmed",
      },
    ],
  },
];

let upcomingRides = UPCOMING_RIDES;

export function getUpcomingRides() {
  return upcomingRides;
}

export function cancelUpcomingRide(
  rideId: string,
  reason: string,
  details: string,
) {
  const rideExists = upcomingRides.some((ride) => ride.id === rideId);
  if (!rideExists) return false;

  upcomingRides = upcomingRides.map((ride) =>
    ride.id === rideId
      ? {
          ...ride,
          status: "Cancelled",
          cancellationReason: reason,
          cancellationDetails: details,
        }
      : ride,
  );
  return true;
}
