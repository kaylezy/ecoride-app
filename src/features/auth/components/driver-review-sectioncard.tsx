import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface ReviewSectionCardProps {
  title: string;
  subtitle: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  iconSource?: ImageSourcePropType;
  onEdit: () => void;
}

export const ReviewSectionCard: React.FC<ReviewSectionCardProps> = ({
  title,
  subtitle,
  iconName,
  iconSource,
  onEdit,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.leftContent}>
        <View style={styles.iconContainer}>
          {iconSource ? (
            <Image source={iconSource} style={styles.iconImage} />
          ) : iconName ? (
            <Ionicons name={iconName} size={24} color="#34A853" />
          ) : (
            <Ionicons name="person-outline" size={24} color="#34A853" />
          )}
        </View>

        <View style={styles.textWrapper}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={onEdit} activeOpacity={0.7} style={styles.editButton}>
        <Text style={styles.editText}>Edit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 10,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  iconImage: {
    width: 28,
    height: 28,
    resizeMode: "contain",
  },
  textWrapper: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
  },
  editButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  editText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#34A853",
  },
});