import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type NotificationCategory = "Promotions" | "Support" | "Updates";
type NotificationKind = "ride" | "payment" | "promotion";
type NotificationDay = "Today" | "Yesterday";

interface DriverNotification {
  id: string;
  category: NotificationCategory;
  day: NotificationDay;
  kind: NotificationKind;
  title: string;
  message: string;
  time: string;
}

const CATEGORIES = ["All", "Promotions", "Support", "Updates"] as const;
type NotificationFilter = (typeof CATEGORIES)[number];

const NOTIFICATIONS: DriverNotification[] = [
  {
    id: "request-1",
    category: "Updates",
    day: "Today",
    kind: "ride",
    title: "New Ride Request",
    message: "You have a new ride request from Lekki phase 1 to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "request-2",
    category: "Updates",
    day: "Today",
    kind: "ride",
    title: "New Ride Request",
    message: "You have a new ride request from Lekki phase 1 to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "payment-1",
    category: "Updates",
    day: "Today",
    kind: "payment",
    title: "Trip Payment Received",
    message: "You received a payment of ₦2,400 for trip to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "payment-2",
    category: "Updates",
    day: "Today",
    kind: "payment",
    title: "Trip Payment Received",
    message: "You received a payment of ₦2,400 for trip to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "payment-3",
    category: "Updates",
    day: "Today",
    kind: "payment",
    title: "Trip Payment Received",
    message: "You received a payment of ₦2,400 for trip to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "promotion-1",
    category: "Promotions",
    day: "Today",
    kind: "promotion",
    title: "Promotion",
    message: "Weekend Bonus is active! Earn 20% more on tips",
    time: "7:30AM",
  },
  {
    id: "payment-4",
    category: "Updates",
    day: "Yesterday",
    kind: "payment",
    title: "Trip Payment Received",
    message: "You received a payment of ₦2,400 for trip to Victoria Island.",
    time: "7:30AM",
  },
  {
    id: "payment-5",
    category: "Updates",
    day: "Yesterday",
    kind: "payment",
    title: "Trip Payment Received",
    message: "You received a payment of ₦2,400 for trip to Victoria Island.",
    time: "7:30AM",
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<NotificationFilter>("All");
  const visibleNotifications = useMemo(
    () =>
      activeFilter === "All"
        ? NOTIFICATIONS
        : NOTIFICATIONS.filter(
            (notification) => notification.category === activeFilter,
          ),
    [activeFilter],
  );

  const openSettings = () => {
    router.push("/driver-settings");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={openSettings}
            accessibilityRole="button"
            accessibilityLabel="Notification settings"
          >
            <Ionicons name="settings-outline" size={19} color="#34A853" />
          </TouchableOpacity>
        </View>

        <View style={styles.tabs}>
          {CATEGORIES.map((category) => {
            const isActive = category === activeFilter;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.tab, isActive && styles.activeTab]}
                onPress={() => setActiveFilter(category)}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
              >
                <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        >
          {(["Today", "Yesterday"] as const).map((day) => {
            const dayNotifications = visibleNotifications.filter(
              (notification) => notification.day === day,
            );
            if (dayNotifications.length === 0) return null;

            return (
              <View key={day} style={styles.daySection}>
                <Text style={styles.dayTitle}>{day}</Text>
                {dayNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                  />
                ))}
              </View>
            );
          })}
          {visibleNotifications.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons
                name="notifications-off-outline"
                size={28}
                color="#9CA3AF"
              />
              <Text style={styles.emptyText}>No notifications in this category</Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function NotificationCard({
  notification,
}: {
  notification: DriverNotification;
}) {
  const iconName =
    notification.kind === "ride"
      ? "car-outline"
      : notification.kind === "payment"
        ? "document-text-outline"
        : "pricetag-outline";
  const iconColor =
    notification.kind === "ride"
      ? "#238B4A"
      : notification.kind === "payment"
        ? "#2196F3"
        : "#29A9E8";
  const iconBackground =
    notification.kind === "ride"
      ? "#E3F1E7"
      : notification.kind === "payment"
        ? "#DFF1FF"
        : "#DFF1FF";

  return (
    <View style={styles.notificationCard}>
      <View style={[styles.notificationIcon, { backgroundColor: iconBackground }]}>
        <Ionicons name={iconName} size={20} color={iconColor} />
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle} numberOfLines={1}>
          {notification.title}
        </Text>
        <Text style={styles.notificationMessage} numberOfLines={2}>
          {notification.message}
        </Text>
      </View>
      <View style={styles.notificationMeta}>
        <Text style={styles.time}>{notification.time}</Text>
        <View style={styles.unreadDot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 16 },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  headerButton: {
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
  headerTitle: { fontFamily: "semibold", fontSize: 15, color: "#111827" },
  tabs: { flexDirection: "row", gap: 8, marginBottom: 12 },
  tab: {
    flex: 1,
    minHeight: 30,
    borderWidth: 1,
    borderColor: "#34A853",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  activeTab: { backgroundColor: "#34A853" },
  tabText: { fontFamily: "medium", fontSize: 10, color: "#34A853" },
  activeTabText: { color: "#FFFFFF" },
  listContent: { paddingBottom: 24 },
  daySection: { marginBottom: 8 },
  dayTitle: {
    fontFamily: "medium",
    fontSize: 11,
    color: "#374151",
    marginBottom: 4,
  },
  notificationCard: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    marginBottom: 5,
  },
  notificationIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  notificationContent: { flex: 1, justifyContent: "center" },
  notificationTitle: {
    fontFamily: "medium",
    fontSize: 11,
    color: "#111827",
  },
  notificationMessage: {
    fontFamily: "regular",
    fontSize: 9,
    lineHeight: 11,
    color: "#9CA3AF",
    marginTop: 1,
  },
  notificationMeta: {
    height: 37,
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginLeft: 5,
  },
  time: { fontFamily: "regular", fontSize: 9, color: "#374151" },
  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#34A853",
  },
  emptyState: { alignItems: "center", paddingVertical: 42, gap: 8 },
  emptyText: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#9CA3AF",
    textAlign: "center",
  },
});
