export type PaymentMethod = "wallet";

export type RepeatDay =
  | "Mon"
  | "Tue"
  | "Wed"
  | "Thu"
  | "Fri"
  | "Sat"
  | "Sun";

export interface CreateRideFormData {
  from: string;
  to: string;
  dateLabel: string;
  timeLabel: string;
  isOneWay: boolean;
  repeatDays: RepeatDay[];
  seats: number;
  farePerSeat: string;
  paymentMethod: PaymentMethod;
}

export const DEFAULT_CREATE_RIDE_FORM: CreateRideFormData = {
  from: "Lekki Phase 1, Lagos",
  to: "Victoria Island, Lagos",
  dateLabel: "Today, May 20",
  timeLabel: "07:30 AM",
  isOneWay: true,
  repeatDays: [],
  seats: 5,
  farePerSeat: "",
  paymentMethod: "wallet",
};

export const REPEAT_DAY_OPTIONS: RepeatDay[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];
