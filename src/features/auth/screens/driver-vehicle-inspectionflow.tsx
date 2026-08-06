import * as ImagePicker from "expo-image-picker";
import { Href, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  InspectionCardList,
  InspectionType,
} from "../components/driver-inspection-cardlist";
import { InspectionHeader } from "../components/driver-inspection-header";

const VehicleInspectionScreen = () => {
  const router = useRouter();

  // Photo state
  const [photos, setPhotos] = useState<Record<InspectionType, string | null>>({
    exterior: null,
    interior: null,
    odometer: null,
    tyre: null,
    safety: null,
  });

  // Camera Handler
  const handleOpenCamera = async (type: InspectionType) => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Camera access is required to take inspection photos.",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      setPhotos((prev) => ({
        ...prev,
        [type]: result.assets[0].uri,
      }));
    }
  };

  const completedCount = Object.values(photos).filter(Boolean).length;

  const handleContinue = () => {
    if (completedCount < 5) {
      Alert.alert(
        "Incomplete Inspection",
        "Please take photos for all inspection requirements to proceed.",
      );
      return;
    }

    // Proceed to next screen
    router.push("/(auth)/(driver)/driver-review-submit" as Href);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Component */}
      <InspectionHeader
        onBack={() => router.back()}
        activeStep={3}
        totalSteps={6}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Title Section */}
        <View style={styles.textHeader}>
          <Text style={styles.title}>Vehicle Inspection</Text>
          <Text style={styles.subTitle}>
            Help us ensure safety on every trip.
          </Text>
        </View>

        {/* 2. Cards List Component */}
        <InspectionCardList photos={photos} onCardPress={handleOpenCamera} />
      </ScrollView>

      {/* 3. Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.8}
          onPress={handleContinue}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  textHeader: {
    marginVertical: 16,
  },
  title: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#111827",
    marginBottom: 4,
  },
  subTitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#6B7280",
  },
  footer: {
    paddingVertical: 16,
  },
  continueBtn: {
    backgroundColor: "#34A853",
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  continueBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default VehicleInspectionScreen;
