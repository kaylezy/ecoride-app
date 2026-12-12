import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DriverProfileCard } from "../components/driver-profile-card";
import { DriverProfileHeaderBar } from "../components/driver-profile-header-bar";
import { DriverProfileMenu } from "../components/driver-profile-menu";
import { DriverProfileStats } from "../components/driver-profile-stats";
import {
  DriverProfileData,
  DriverProfileMenuItem,
} from "../types/driverProfileTypes";

const MENU_ITEMS: DriverProfileMenuItem[] = [
  {
    id: "personal-info",
    title: "Personal Information",
    icon: "person-outline",
  },
  { id: "payment-methods", title: "Payment Methods", icon: "business-outline" },
  { id: "vehicle-details", title: "Vehicle Details", icon: "car-outline" },
  { id: "document", title: "Document", icon: "document-text-outline" },
  { id: "ride-history", title: "Ride History", icon: "car-outline" },
  { id: "saved-locations", title: "Saved Locations", icon: "location-outline" },
  { id: "refer-earn", title: "Refer & Earn", icon: "gift-outline" },
];

const DEFAULT_PROFILE: DriverProfileData = {
  name: "Daniel O",
  email: "tola.adeyemi@gmail.com",
  rating: 4.8,
  avatarUrl:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  verified: true,
  ridesCompleted: 123,
  spent: "14,200",
  saved: "1,500",
};

export default function DriverProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<DriverProfileData>(DEFAULT_PROFILE);

  useEffect(() => {
    const load = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("userData");
        if (!savedUser) return;

        const parsed = JSON.parse(savedUser);
        const displayName =
          parsed.name ||
          [parsed.firstName, parsed.lastName].filter(Boolean).join(" ") ||
          parsed.email?.split("@")[0] ||
          DEFAULT_PROFILE.name;

        setProfile((prev) => ({
          ...prev,
          name: displayName,
          email: parsed.email || prev.email,
          avatarUrl: parsed.avatarUrl || prev.avatarUrl,
          rating: Number(parsed.rating ?? prev.rating),
        }));
      } catch (error) {
        console.error("[DriverProfileScreen] Failed to load user:", error);
      }
    };

    load();
  }, []);

  const notifySoon = (feature: string) => {
    Alert.alert(feature, "This feature will be available soon.");
  };

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(["userToken", "userData"]);
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <DriverProfileHeaderBar
          onSettings={() => router.push("/driver-settings" as any)}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <DriverProfileCard
            profile={profile}
            onPress={() => notifySoon("Edit Profile")}
          />

          <DriverProfileStats
            ridesCompleted={profile.ridesCompleted}
            spent={profile.spent}
            saved={profile.saved}
          />

          <DriverProfileMenu
            items={MENU_ITEMS}
            onPressItem={(itemId) => {
              const item = MENU_ITEMS.find((menu) => menu.id === itemId);
              notifySoon(item?.title ?? "Feature");
            }}
          />

          {/* <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity> */}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FEF5",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  logoutButton: {
    marginTop: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  logoutText: {
    fontFamily: "semibold",
    fontSize: 15,
    color: "#DC2626",
  },
});
