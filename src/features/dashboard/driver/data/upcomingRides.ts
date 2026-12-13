import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  UpcomingRideItem,
  UpcomingRideSummary,
} from "../types/upcomingRideTypes";

const CREATED_RIDES_STORAGE_KEY = "driverCreatedRides";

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

let upcomingRides = [...UPCOMING_RIDES];
let createdRides: UpcomingRideItem[] = [];

export function getUpcomingRides() {
  return upcomingRides;
}

function isUpcomingRideItem(value: unknown): value is UpcomingRideItem {
  if (typeof value !== "object" || value === null) return false;
  const ride = value as Record<string, unknown>;

  return (
    typeof ride.id === "string" &&
    typeof ride.fromArea === "string" &&
    typeof ride.fromCity === "string" &&
    typeof ride.toArea === "string" &&
    typeof ride.toCity === "string" &&
    typeof ride.expiredTime === "string" &&
    (ride.status === "Confirmed" ||
      ride.status === "Upcoming" ||
      ride.status === "Cancelled" ||
      ride.status === "Completed") &&
    typeof ride.seats === "number" &&
    typeof ride.repeatRide === "boolean" &&
    typeof ride.estTime === "string" &&
    typeof ride.fareFee === "string" &&
    Array.isArray(ride.filterTags) &&
    typeof ride.departureDate === "string" &&
    typeof ride.departureTime === "string" &&
    typeof ride.distance === "string" &&
    typeof ride.passengersBooked === "number" &&
    typeof ride.availableSeats === "number" &&
    Array.isArray(ride.passengers)
  );
}

export async function loadCreatedUpcomingRides() {
  const savedRides = await AsyncStorage.getItem(CREATED_RIDES_STORAGE_KEY);
  if (!savedRides) return;

  const parsedRides: unknown = JSON.parse(savedRides);
  if (
    !Array.isArray(parsedRides) ||
    !parsedRides.every(isUpcomingRideItem)
  ) {
    throw new Error("Saved created rides are invalid.");
  }

  createdRides = parsedRides;
  const createdRideIds = new Set(createdRides.map((ride) => ride.id));
  upcomingRides = [
    ...createdRides,
    ...upcomingRides.filter((ride) => !createdRideIds.has(ride.id)),
  ];
}

export async function addUpcomingRide(ride: UpcomingRideItem) {
  if (upcomingRides.some((existingRide) => existingRide.id === ride.id)) {
    throw new Error(`Ride with id "${ride.id}" already exists.`);
  }

  const nextCreatedRides = [ride, ...createdRides];
  await AsyncStorage.setItem(
    CREATED_RIDES_STORAGE_KEY,
    JSON.stringify(nextCreatedRides),
  );
  createdRides = nextCreatedRides;
  upcomingRides = [ride, ...upcomingRides];
}

export async function cancelUpcomingRide(
  rideId: string,
  reason: string,
  details: string,
) {
  const ride = upcomingRides.find((item) => item.id === rideId);
  if (!ride) return false;

  const updatedRide = {
    ...ride,
    status: "Cancelled" as const,
    cancellationReason: reason,
    cancellationDetails: details,
  };
  const createdRideIndex = createdRides.findIndex((item) => item.id === rideId);
  if (createdRideIndex >= 0) {
    const nextCreatedRides = [...createdRides];
    nextCreatedRides[createdRideIndex] = updatedRide;
    await AsyncStorage.setItem(
      CREATED_RIDES_STORAGE_KEY,
      JSON.stringify(nextCreatedRides),
    );
    createdRides = nextCreatedRides;
  }

  upcomingRides = upcomingRides.map((ride) =>
    ride.id === rideId ? updatedRide : ride,
  );
  return true;
}

export async function completeUpcomingRide(rideId: string) {
  const ride = upcomingRides.find((item) => item.id === rideId);
  if (!ride || ride.status === "Completed" || ride.status === "Cancelled") {
    return false;
  }

  const updatedRide = { ...ride, status: "Completed" as const };
  const createdRideIndex = createdRides.findIndex((item) => item.id === rideId);
  if (createdRideIndex >= 0) {
    const nextCreatedRides = [...createdRides];
    nextCreatedRides[createdRideIndex] = updatedRide;
    await AsyncStorage.setItem(
      CREATED_RIDES_STORAGE_KEY,
      JSON.stringify(nextCreatedRides),
    );
    createdRides = nextCreatedRides;
  }

  upcomingRides = upcomingRides.map((item) =>
    item.id === rideId ? updatedRide : item,
  );
  return true;
}
