import { Href, useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ReviewNoticeCard } from "../components/driver-submission-review";

const ApplicationSubmittedScreen = () => {
  const router = useRouter();

  const handleFinish = () => {
    // Routes the user to home/dashboard or auth landing
    router.replace("/(driver-tabs)" as Href);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Back Button */}
      {/* <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={20} color="#111827" />
        </TouchableOpacity>
      </View> */}

      <View style={styles.scrollContent}>
        {/* Top Hero Illustration */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require("../../../../assets/images/login-img.png")}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Application Submitted!</Text>
          <Text style={styles.subtitle}>
            Thank you! Your application is now under review. We’ll notify you
            once you’re approved
          </Text>
        </View>

        {/* Time Estimate Banner */}
        <ReviewNoticeCard />
      </View>

      {/* Footer Continue Action */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.8}
          onPress={handleFinish}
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
  headerRow: {
    marginVertical: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },
  scrollContent: {
    alignItems: "center",
    paddingBottom: 20,
  },
  illustrationContainer: {
    width: "100%",
    height: 240,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  illustration: {
    width: "100%",
    height: "100%",
  },
  textContainer: {
    alignItems: "center",
    marginTop: 16,
    paddingHorizontal: 12,
  },
  title: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 66,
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

export default ApplicationSubmittedScreen;
