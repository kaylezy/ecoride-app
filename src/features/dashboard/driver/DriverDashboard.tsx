import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const getDisplayName = (user: any) => {
  if (!user) return "there";
  if (user.firstName) return user.firstName;
  if (user.name) return user.name.split(" ")[0];
  if (user.email) return user.email.split("@")[0];
  return "there";
};

export default function DriverDashboard() {
  const [displayName, setDisplayName] = useState("there");
  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("userData");
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser);
          setDisplayName(getDisplayName(parsedUser));
        }
      } catch (error) {
        console.error("[DriverDashboard] Failed to read userData:", error);
      }
    };

    loadProfile();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.name}>{displayName} 👋</Text>

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Drive with EcoRide</Text>
          <Text style={styles.heroSubtitle}>
            Manage your trips and bookings
          </Text>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Start driving</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Earnings</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoValue}>4.9</Text>
            <Text style={styles.infoLabel}>Rating</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoValue}>12</Text>
            <Text style={styles.infoLabel}>Rides</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoValue}>₦32,400</Text>
            <Text style={styles.infoLabel}>Earnings</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active ride</Text>
          <View style={styles.activityCard}>
            <Text style={styles.activityTitle}>Lekki Phase 1 → V.I, Lagos</Text>
            <Text style={styles.activitySubtitle}>Starts at 8:00 am</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming trips</Text>
          <View style={styles.upcomingCard}>
            <Text style={styles.activityTitle}>Ikeja → Yaba</Text>
            <Text style={styles.activitySubtitle}>Tomorrow, 7:30 am</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  container: { flex: 1, padding: 24 },
  greeting: { fontFamily: "regular", fontSize: 16, color: "#374151" },
  name: {
    fontFamily: "bold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 24,
  },
  heroCard: {
    backgroundColor: "#34A853",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  heroTitle: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#FFFFFF",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#D9F8D9",
    marginBottom: 20,
  },
  heroActions: { flexDirection: "row", gap: 12 },
  heroButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
  heroButtonText: { color: "#111827", fontFamily: "bold" },
  secondaryButton: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
  secondaryButtonText: { color: "#FFFFFF", fontFamily: "medium" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  infoValue: { fontFamily: "bold", fontSize: 20, color: "#111827" },
  infoLabel: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 6,
  },
  section: { marginBottom: 20 },
  sectionTitle: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
    marginBottom: 12,
  },
  activityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  upcomingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  activityTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  activitySubtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
  },
});
