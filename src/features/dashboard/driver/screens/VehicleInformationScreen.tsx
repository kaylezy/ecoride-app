import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const VEHICLE_DETAILS = [
  { id: "type", label: "Vehicle Type", icon: "car-outline" as const },
  { id: "color", label: "Color", icon: "color-palette-outline" as const },
  { id: "plate", label: "License Plate", icon: "document-text-outline" as const },
  { id: "interior", label: "Interior & Exterior", icon: "people-outline" as const },
  { id: "year", label: "Year", icon: "calendar-outline" as const },
  { id: "condition", label: "Vehicle Condition", icon: "document-text-outline" as const },
];

export default function VehicleInformationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Vehicle Information</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.vehicleCard}>
            <View style={styles.vehicleImageWrap}>
              <Image
                source={require("../../../../../assets/images/profile-car.png")}
                style={styles.vehicleImage}
                resizeMode="contain"
                accessibilityLabel="Vehicle"
              />
            </View>
            <View style={styles.vehicleInfo}>
              <Text style={styles.vehicleName}>Toyota Corolla</Text>
              <Text style={styles.vehicleMeta}>2020 White</Text>
              <Text style={styles.vehicleMeta}>ABC 123 XY</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons
                  name="checkmark-circle"
                  size={13}
                  color="#238B4A"
                />
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailsList}>
            {VEHICLE_DETAILS.map((detail) => (
              <View key={detail.id} style={styles.detailRow}>
                <Ionicons
                  name={detail.icon}
                  size={19}
                  color="#34A853"
                  style={styles.detailIcon}
                />
                <Text style={styles.detailLabel}>{detail.label}</Text>
                <View style={styles.completeBadge}>
                  <Ionicons name="checkmark" size={15} color="#FFFFFF" />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 18 },
  header: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  headerSpacer: { width: 36, height: 36 }, 
  content: { paddingBottom: 24, },
  vehicleCard: {
    minHeight: 108,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 11,
    paddingVertical: 8,
    marginBottom: 13,
  },
  vehicleImageWrap: {
    width: "56%",
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  vehicleImage: { width: "100%", height: "100%" },
  vehicleInfo: { flex: 1, alignItems: "flex-start" },
  vehicleName: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginBottom: 2,
  },
  vehicleMeta: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#7B8491",
    marginTop: 1,
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#E3F1E7",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginTop: 6,
  },
  verifiedText: {
    fontFamily: "semibold",
    fontSize: 10,
    color: "#238B4A",
  },
  detailsList: { gap: 7 },
  detailRow: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 13,
  },
  detailIcon: { width: 22 },
  detailLabel: {
    flex: 1,
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
    marginLeft: 12,
  },
  completeBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
});
