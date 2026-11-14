import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { UpcomingRideCard } from "../components/upcoming-ride-card";
import { UpcomingRideFilterTabs } from "../components/upcoming-ride-filter-tabs";
import { UpcomingRideHeader } from "../components/upcoming-ride-header";
import { UpcomingRideSummaryCard } from "../components/upcoming-ride-summary-card";
import {
  UpcomingRideFilter,
  UpcomingRideItem,
  UpcomingRideSummary,
} from "../types/upcomingRideTypes";

const SUMMARY: UpcomingRideSummary = {
  ridesToday: 2,
  totalEarning: "₦ 4,800.00",
};

const MOCK_RIDES: UpcomingRideItem[] = [
  {
    id: "1",
    fromArea: "Lekki Phase 1",
    fromCity: "Lagos",
    toArea: "Victoria Island",
    toCity: "Lagos",
    expiredTime: "00:54",
    status: "Confirmed",
    seats: 4,
    repeatRide: true,
    estTime: "45 mins",
    fareFee: "₦ 1,200",
    filterTags: ["all", "today"],
  },
  {
    id: "2",
    fromArea: "Ajah",
    fromCity: "Lagos",
    toArea: "Ojodu Berger",
    toCity: "Lagos",
    expiredTime: "02:54",
    status: "Confirmed",
    seats: 4,
    repeatRide: false,
    estTime: "1 hr",
    fareFee: "₦ 2,200",
    filterTags: ["all", "today"],
  },
  {
    id: "3",
    fromArea: "Ikeja",
    fromCity: "Lagos",
    toArea: "Yaba",
    toCity: "Lagos",
    expiredTime: "04:20",
    status: "Confirmed",
    seats: 3,
    repeatRide: true,
    estTime: "35 mins",
    fareFee: "₦ 1,500",
    filterTags: ["all", "tomorrow"],
  },
  {
    id: "4",
    fromArea: "Surulere",
    fromCity: "Lagos",
    toArea: "Victoria Island",
    toCity: "Lagos",
    expiredTime: "06:10",
    status: "Confirmed",
    seats: 5,
    repeatRide: false,
    estTime: "50 mins",
    fareFee: "₦ 1,800",
    filterTags: ["all", "next_week"],
  },
];

export default function UpcomingRideScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] =
    useState<UpcomingRideFilter>("all");

  const filteredRides = useMemo(() => {
    if (activeFilter === "all") return MOCK_RIDES;
    return MOCK_RIDES.filter((ride) => ride.filterTags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <UpcomingRideHeader
          onBack={() => router.replace("/(driver-tabs)" as any)}
        />

        <UpcomingRideSummaryCard summary={SUMMARY} />
        <UpcomingRideFilterTabs
          activeFilter={activeFilter}
          onChange={setActiveFilter}
        />

        <FlatList
          data={filteredRides}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <UpcomingRideCard
              ride={item}
              onViewDetails={(rideId) =>
                console.log("[UpcomingRide] View details:", rideId)
              }
              onSeePassengers={(rideId) =>
                console.log("[UpcomingRide] See passengers:", rideId)
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No upcoming rides</Text>
              <Text style={styles.emptySubtitle}>
                Rides for this filter will show up here.
              </Text>
            </View>
          }
        />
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
  listContent: {
    paddingBottom: 24,
  },
  emptyState: {
    paddingTop: 40,
    alignItems: "center",
  },
  emptyTitle: {
    fontFamily: "semibold",
    fontSize: 16,
    color: "#111827",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontFamily: "regular",
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
  },
});
