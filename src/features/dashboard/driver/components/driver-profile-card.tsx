import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { DriverProfileData } from "../types/driverProfileTypes";

interface DriverProfileCardProps {
  profile: DriverProfileData;
  onPress?: () => void;
}

export const DriverProfileCard: React.FC<DriverProfileCardProps> = ({
  profile,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}</Text>
          {profile.verified ? (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark" size={10} color="#34A853" />
            </View>
          ) : null}
        </View>
        <Text style={styles.email} numberOfLines={1}>
          {profile.email}
        </Text>
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color="#FBBF24" />
          <Text style={styles.ratingText}>{profile.rating.toFixed(1)}</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#34A853",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 2,
  },
  name: {
    fontFamily: "bold",
    fontSize: 17,
    color: "#FFFFFF",
  },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  email: {
    fontFamily: "regular",
    fontSize: 12,
    color: "#E8F5E9",
    marginBottom: 6,
  },
  ratingBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  ratingText: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#111827",
  },
});
