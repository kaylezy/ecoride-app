import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface RouteHeaderBannerProps {
  origin: string;
  destination: string;
  date: string;
  time: string;
  statusText?: string;
}

export const RouteHeaderBanner: React.FC<RouteHeaderBannerProps> = ({
  origin,
  destination,
  date,
  time,
  statusText = "Seat Full",
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.routeText}>
          {origin} {"\u2192"} {destination}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{statusText}</Text>
        </View>
      </View>
      <Text style={styles.subText}>
        {date} {"\u2022"} {time}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#34A853",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
    
  },
  routeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    
  },
  badge: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "500",
  },
  subText: {
    color: "#E8F5E9",
    fontSize: 13,
    fontWeight: "400",
  },
});