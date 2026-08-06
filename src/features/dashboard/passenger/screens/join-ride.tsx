import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { RideCardItem, RideItemData } from "../../../dashboard/passenger/components/ride-card-item";
import { RouteHeaderBanner } from "../../../dashboard/passenger/components/route-header-banner";

const MOCK_RIDES: RideItemData[] = [
  {
    id: "1",
    driverName: "Daniel O.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    time: "07:30 AM",
    origin: "Lekki Phase 1",
    destination: "V.I, Lagos",
    price: "1,200",
    seatsLeft: 3,
  },
  {
    id: "2",
    driverName: "Samule A",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    time: "10:30 AM",
    origin: "Ojodu Berger",
    destination: "V.I, Lagos",
    price: "1,800",
    seatsLeft: 5,
  },
  {
    id: "3",
    driverName: "Kennedy I",
    avatarUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop",
    time: "08:00 AM",
    origin: "Ajah",
    destination: "Ojodu Berger",
    price: "1,300",
    seatsLeft: 2,
  },
  {
    id: "4",
    driverName: "Chidi Ben",
    avatarUrl:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
    time: "11:45 AM",
    origin: "Lekki Phase 1",
    destination: "Yaba",
    price: "1,500",
    seatsLeft: 5,
  },
];

export default function JoinRideScreen() {
  const router = useRouter();

  const handleJoinRide = (rideId: string) => {
    // Navigate to ride detail or booking confirmation flow
    console.log("Joining ride:", rideId);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Join Ride</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="notifications-outline" size={20} color="#34A853" />
        </TouchableOpacity>
      </View>

      {/* Ride List */}
      <FlatList
        data={MOCK_RIDES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <RouteHeaderBanner
            origin="Ojodu Berger"
            destination="V.I, Lagos"
            date="Today May 20"
            time="07:00 AM"
            statusText="Seat Full"
          />
        }
        renderItem={({ item }) => (
          <RideCardItem ride={item} onJoin={handleJoinRide} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: -30,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});