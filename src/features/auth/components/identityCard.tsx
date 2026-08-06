// src/features/auth/components/identityCard.tsx

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ImageSourcePropType } from "react-native";
interface IdentityCardProps {
  image?: ImageSourcePropType;
  type:
    | "driver-license"
    | "vehicle-reg"
    | "insurance"
    | "selfie"
    | "security"
    | "national-id"
    | "exterior"
    | "interior"
    | "odometer"
    | "tyre"
    | "safety";
  title: string;
  subtitle: string;
  isCaptured?: boolean;
  status?: "idle" | "pending";
  onPressCheck?: () => void;
}

const IdentityCard: React.FC<IdentityCardProps> = ({
  image,
  type,
  title,
  subtitle,
  isCaptured = false,
  status = "idle",
  onPressCheck,
}) => {


  const isSecurity = type === "security";
  const isPending = status === "pending";

  // Helper function to render the exact image asset per type
  const renderCardImage = () => {
    switch (type) {
      case "driver-license":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/licence-img.png")}
          />
        );
      case "vehicle-reg":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/document-img.png")}
          />
        );
      case "insurance":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/insurance-img.png")}
          />
        );
      case "selfie":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/user-profile-focus.png")}
          />
        );
      case "security":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/security-lock.png")}
          />
        );
        case "exterior":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/exterior-img.png")}
          />
        );
        case "interior":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/interior-img.png")}
          />
        );
         case "odometer":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/odometer-img.png")}
          />
        );
         case "tyre":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/tire-img.png")}
          />
        );
         case "safety":
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/safety-img.png")}
          />
        );
      default:
        return (
          <Image
            style={styles.cardIcon}
            source={require("../../../../assets/images/id-card-sharp.png")}
          />
        );
    }
  };

  return (
    <View style={[styles.card, isSecurity && styles.securityCard]}>
      <View style={styles.leftContent}>
        {/* Render Dynamic Image */}
        <View style={styles.iconContainer}>{renderCardImage()}</View>

        <View style={styles.textWrapper}>
          <Text
            style={[
              styles.title,
              isSecurity && styles.securityText,
              isPending && styles.pendingTitleText,
            ]}
          >
            {isPending ? `${title} Pending` : title}
          </Text>
          {subtitle ? (
            <Text
              style={[
                styles.subtitle,
                isSecurity && styles.securityText,
                isPending && styles.pendingSubtitleText,
              ]}
            >
              {isPending
                ? "We’re already reviewing your information"
                : subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {/* Right Action Check Circle */}
      {!isSecurity && (
        <TouchableOpacity
          style={[styles.checkbox, isCaptured && styles.checkboxCaptured]}
          onPress={onPressCheck}
          activeOpacity={0.7}
        >
          {isCaptured && <Ionicons name="checkmark" size={14} color="#FFF" />}
        </TouchableOpacity>
      )}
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
    marginBottom: 12,
  },
  securityCard: {
    backgroundColor: "#F0FDF4",
    borderColor: "#DCFCE7",
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    marginRight: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardIcon: {
    width: 44,
    height: 44,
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
  pendingTitleText: {
    color: "#EAB308",
  },
  subtitle: {
    fontSize: 12,
    color: "#6B7280",
  },
  pendingSubtitleText: {
    color: "#9CA3AF",
  },
  securityText: {
    color: "#34A853",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxCaptured: {
    backgroundColor: "#34A853",
    borderColor: "#34A853",
  },
});

export default IdentityCard;
