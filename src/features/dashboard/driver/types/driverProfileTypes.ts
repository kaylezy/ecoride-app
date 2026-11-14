export interface DriverProfileData {
  name: string;
  email: string;
  rating: number;
  avatarUrl: string;
  verified: boolean;
  ridesCompleted: number;
  spent: string;
  saved: string;
}

export interface DriverProfileMenuItem {
  id: string;
  title: string;
  icon:
    | "person-outline"
    | "business-outline"
    | "car-outline"
    | "document-text-outline"
    | "location-outline"
    | "gift-outline";
}
