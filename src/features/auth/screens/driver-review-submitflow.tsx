import { Ionicons } from "@expo/vector-icons";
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
import {SafeAreaView} from 'react-native-safe-area-context'

import { ReviewHeader } from "../components/driver-review-header";
import { ReviewSectionCard } from "../components/driver-review-sectioncard";

const ReviewAndSubmitScreen = () => {
  const router = useRouter();
  const [isConfirmed, setIsConfirmed] = useState(true);

  // Define navigation routes for each section edit
  const handleEditPersonal = () => router.push("/(auth)/(driver)/driver-role" as Href);
  const handleEditDriving = () => router.push("/(auth)/(driver)/driver-verification" as Href);
  const handleEditVehicle = () =>  router.push("/(auth)/(driver)/driver-vehicle-inspection" as Href);
  const handleEditDocuments = () => router.push("/(auth)/(driver)/driver-verification" as Href);
//   const handleEditBank = () => router.push("/driver/bank-details" as Href);

  const handleSubmit = () => {
    if (!isConfirmed) {
      Alert.alert("Confirmation Required", "Please confirm that all information provided is accurate.");
      return;
    }
    // Proceed to submission success/onboarding page
    router.push("/(auth)/(driver)/driver-application-submitted" as Href);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Step Header with 5 Active Steps */}
      <ReviewHeader onBack={() => router.back()} activeStep={5} totalSteps={6} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title Header */}
        <View style={styles.textHeader}>
          <Text style={styles.title}>Review & Submit</Text>
          <Text style={styles.subTitle}>Please review your information before submitting.</Text>
        </View>

        {/* 2. Review Section Cards */}
        <View style={styles.cardsContainer}>
          <ReviewSectionCard
            title="Personal Information"
            subtitle="Olu Japhet"
            iconName="person-outline"
            onEdit={handleEditPersonal}
          />

          <ReviewSectionCard
            title="Driving Information"
            subtitle="License ABC 123455"
            iconName="card-outline"
            onEdit={handleEditDriving}
          />

          <ReviewSectionCard
            title="Vehicle Information"
            subtitle="Toyota Corolla 2020"
            iconName="car-outline"
            onEdit={handleEditVehicle}
          />

          <ReviewSectionCard
            title="Documents"
            subtitle="4 documents uploaded"
            iconName="document-text-outline"
            onEdit={handleEditDocuments}
          />

          {/* <ReviewSectionCard
            title="Bank Details"
            subtitle="GTBank ******6789"
            iconName="business-outline"
            onEdit={handleEditBank}
          /> */}
        </View>

        {/* 3. Confirmation Checkbox */}
        <TouchableOpacity
          style={styles.confirmationRow}
          activeOpacity={0.8}
          onPress={() => setIsConfirmed(!isConfirmed)}
        >
          <View style={[styles.checkbox, isConfirmed && styles.checkboxChecked]}>
            {isConfirmed && <Ionicons name="checkmark" size={14} color="#FFF" />}
          </View>
          <Text style={styles.confirmationText}>
            I confirm that all information provided is accurate and correct.
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 4. Bottom Action Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.continueBtn} activeOpacity={0.8} onPress={handleSubmit}>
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
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subTitle: {
    fontSize: 14,
    color: "#6B7280",
  },
  cardsContainer: {
    marginVertical: 4,
  },
  confirmationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    paddingRight: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: "#34A853",
    borderColor: "#34A853",
  },
  confirmationText: {
    flex: 1,
    fontSize: 12,
    color: "#374151",
    lineHeight: 18,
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

export default ReviewAndSubmitScreen;