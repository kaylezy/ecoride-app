import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { UpcomingRideCard } from "../components/upcoming-ride-card";
import { UpcomingRideFilterTabs } from "../components/upcoming-ride-filter-tabs";
import { UpcomingRideHeader } from "../components/upcoming-ride-header";
import { UpcomingRideSummaryCard } from "../components/upcoming-ride-summary-card";
import {
  getUpcomingRides,
  loadCreatedUpcomingRides,
  UPCOMING_RIDE_SUMMARY,
} from "../data/upcomingRides";
import { UpcomingRideFilter } from "../types/upcomingRideTypes";

export default function UpcomingRideScreen() {
  const router = useRouter();
  const { rideId } = useLocalSearchParams<{
    rideId?: string | string[];
  }>();
  const selectedRideId = Array.isArray(rideId) ? rideId[0] : rideId;
  const [activeFilter, setActiveFilter] =
    useState<UpcomingRideFilter>("all");
  const [rides, setRides] = useState(getUpcomingRides);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      if (selectedRideId) setActiveFilter("all");
      const refreshRides = async () => {
        try {
          await loadCreatedUpcomingRides();
          if (isActive) setRides(getUpcomingRides());
        } catch (error) {
          console.error("[UpcomingRideScreen] Failed to load created rides:", error);
          if (isActive) {
            setRides(getUpcomingRides());
            Alert.alert(
              "Rides unavailable",
              "Created rides could not be loaded. Please try again.",
            );
          }
        }
      };

      refreshRides();
      return () => {
        isActive = false;
      };
    }, [selectedRideId]),
  );

  const filteredRides = useMemo(() => {
    const activeRides = rides.filter((ride) => ride.status !== "Completed");
    const filtered =
      activeFilter === "all"
        ? activeRides
        : activeRides.filter((ride) =>
            ride.filterTags.includes(activeFilter),
          );
    if (!selectedRideId) return filtered;
    return [...filtered].sort(
      (left, right) =>
        Number(right.id === selectedRideId) -
        Number(left.id === selectedRideId),
    );
  }, [activeFilter, rides, selectedRideId]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <UpcomingRideHeader
          onBack={() => router.replace("/(driver-tabs)" as any)}
          onNotifications={() => router.push("/notifications")}
        />

        <UpcomingRideSummaryCard summary={UPCOMING_RIDE_SUMMARY} />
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
                router.push({
                  pathname: "/driver-ride-details",
                  params: { id: rideId },
                })
              }
              onSeePassengers={(rideId) =>
                router.push({
                  pathname: "/ride-request",
                  params: { rideId },
                })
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
