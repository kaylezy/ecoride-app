import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface ReviewNoticeCardProps {
  title?: string;
  subtitle?: string;
}

export const ReviewNoticeCard: React.FC<ReviewNoticeCardProps> = ({
  title = "Review usually takes",
  subtitle = "24–48 hours",
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons name="time-outline" size={28} color="#34A853" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EDF7ED", // Light green background matching UI
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 28,
    marginVertical: 44,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#34A853",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#34A853",
  },
});
