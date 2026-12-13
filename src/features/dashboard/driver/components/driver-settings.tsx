import { Ionicons } from "@expo/vector-icons";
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

import { SettingsProfileCard } from "../../passenger/components/settings-profile-card";
import { SettingsRowItem } from "../../passenger/components/settings-row-items";

interface DriverSettingsProps {
  onBack?: () => void;
}

const DEFAULT_USER = {
  name: "Daniel O",
  email: "tola.adeyemi@gmail.com",
  avatarUrl:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
};

const DriverSettings: React.FC<DriverSettingsProps> = ({ onBack }) => {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [user, setUser] = useState(DEFAULT_USER);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("userData");
        if (!savedUser) return;

        const parsed = JSON.parse(savedUser);
        const displayName =
          parsed.name ||
          [parsed.firstName, parsed.lastName].filter(Boolean).join(" ") ||
          parsed.email?.split("@")[0] ||
          DEFAULT_USER.name;

        setUser({
          name: displayName,
          email: parsed.email || DEFAULT_USER.email,
          avatarUrl: parsed.avatarUrl || DEFAULT_USER.avatarUrl,
        });
      } catch (error) {
        console.error("[DriverSettings] Failed to load user:", error);
      }
    };

    loadUser();
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    router.back();
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(["userToken", "userData"]);
      router.replace("/driver-auth/login");
    } catch (error) {
      console.error("[DriverSettings] Failed to log out:", error);
      Alert.alert("Unable to log out", "Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SettingsProfileCard
          name={user.name}
          email={user.email}
          avatarUrl={user.avatarUrl}
          onPress={() => router.push("/update-profile-screen" as any)}
        />

        <View style={styles.cardGroup}>
          <SettingsRowItem
            icon="key-outline"
            title="Change Password"
            onPress={() => router.push("/change-password" as any)}
          />
          <SettingsRowItem
            icon="notifications-outline"
            title="Notifications"
            type="toggle"
            toggleValue={notificationsEnabled}
            onToggleChange={setNotificationsEnabled}
          />
          <SettingsRowItem
            icon="finger-print-outline"
            title="Biometrics"
            type="toggle"
            toggleValue={biometricsEnabled}
            onToggleChange={setBiometricsEnabled}
            showDivider={false}
          />
        </View>

        <View style={styles.cardGroup}>
          <SettingsRowItem
            icon="help-circle-outline"
            title="FAQs"
            onPress={() => router.push("/faqs" as any)}
          />
          <SettingsRowItem
            icon="shield-checkmark-outline"
            title="Help & Support"
            onPress={() => router.push("/support" as any)}
          />
          <SettingsRowItem
            icon="document-text-outline"
            title="Terms of Service"
            onPress={() => router.push("/terms" as any)}
          />
          <SettingsRowItem
            icon="shield-outline"
            title="Privacy Policy"
            onPress={() => router.push("/privacy-policy" as any)}
          />
          <SettingsRowItem
            icon="information-circle-outline"
            title="About EcoRide"
            onPress={() => router.push("/about" as any)}
            showDivider={false}
          />
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  headerSpacer: {
    width: 36,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  cardGroup: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#EF4444",
  },
});

export default DriverSettings;
