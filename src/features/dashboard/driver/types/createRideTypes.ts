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
  dateValue: string;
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
  dateValue: getLocalDateValue(new Date()),
  dateLabel: formatDepartureDate(new Date()),
  timeLabel: "07:30",
  isOneWay: true,
  repeatDays: [],
  seats: 5,
  farePerSeat: "",
  paymentMethod: "wallet",
};

export function getLocalDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDepartureDate(date: Date) {
  const today = new Date();
  const isToday =
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();
  const formattedDate = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return isToday ? `Today, ${formattedDate}` : formattedDate;
}

export const REPEAT_DAY_OPTIONS: RepeatDay[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];
