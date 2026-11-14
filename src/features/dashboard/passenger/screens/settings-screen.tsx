import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SettingsProfileCard } from "../components/settings-profile-card";
import { SettingsRowItem } from "../components/settings-row-items";

const SettingsScreen = () => {
  const router = useRouter();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);

  const user = {
    name: "Tola Adeyemi",
    email: "tola.adeyemi@gmail.com",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("userData");
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header Card */}
        <SettingsProfileCard
          name={user.name}
          email={user.email}
          avatarUrl={user.avatarUrl}
          onPress={() => router.push("/update-profile-screen" as any)}
        />

        {/* Security & Preferences Group */}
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

        {/* Support & Legal Group */}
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
            onPress={() => router.push("/privacy" as any)}
          />
          <SettingsRowItem
            icon="information-circle-outline"
            title="About EcoRide"
            onPress={() => router.push("/about" as any)}
            showDivider={false}
          />
        </View>

        {/* Log Out Button Card */}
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

export default SettingsScreen;
