import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { dashboardApi } from "../../api/dashboardApi";
import { ProfileHeader } from "../../passenger/components/profile-header";
import { ProfileMenuItem } from "../../passenger/components/profile-menu-item";
import { PassengerProfile } from "../../types/dashboardTypes";

const ProfileScreen = () => {
  const router = useRouter();
  const [profile, setProfile] = useState<PassengerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await dashboardApi.getPassengerProfile();
        if (response.success && response.data) {
          console.log("Passenger profile loaded successfully", response.data);
          setProfile(response.data);
        } else {
          console.log("Passenger profile response error", response);
          setError(response.message ?? "Unable to load profile.");
        }
      } catch (err: any) {
        console.log("Failed to load passenger profile", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load profile.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const user = {
    name:
      profile?.name ||
      [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") ||
      "Passenger",
    email: profile?.email ?? "",
    rating: profile?.rating ?? 0,
    avatarUrl:
      profile?.avatarUrl ||
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    rides: profile?.rides ?? 0,
    spent: profile?.spent ?? "0",
    saved: profile?.saved ?? "0",
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#34A853" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => router.push("/passenger-settings" as any)}
        >
          <Ionicons name="settings-outline" size={20} color="#34A853" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <ProfileHeader
          name={user.name}
          email={user.email}
          rating={user.rating}
          avatarUrl={user.avatarUrl}
          rides={user.rides}
          spent={user.spent}
          saved={user.saved}
        />

        <View style={styles.menuSection}>
          <ProfileMenuItem
            icon="person-outline"
            title="Personal Information"
            onPress={() => router.push("/personal-info" as any)}
          />
          <ProfileMenuItem
            icon="wallet-outline"
            title="Payment Methods"
            onPress={() => router.push("/payment-methods" as any)}
          />
          <ProfileMenuItem
            icon="car-outline"
            title="Ride History"
            onPress={() => router.push("/ride-history" as any)}
          />
          <ProfileMenuItem
            icon="location-outline"
            title="Saved Locations"
            onPress={() => router.push("/saved-locations" as any)}
          />
          <ProfileMenuItem
            icon="gift-outline"
            title="Refer & Earn"
            onPress={() => router.push("/referrals" as any)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    position: "relative",
  },
  headerTitleContainer: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  settingsBtn: {
    position: "absolute",
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  menuSection: {
    width: "100%",
  },
  errorContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  errorText: {
    color: "#B91C1C",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default ProfileScreen;
