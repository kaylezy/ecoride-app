import CustomButton from "@/components/button";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const WelcomeOnboard = () => {
  const router = useRouter();

  // Feature list item render helper
  const renderFeatureItem = (text: string) => (
    <View style={styles.featureRow}>
      <View style={styles.featureIconContainer}>
        <Ionicons name="checkmark" size={12} color="#FFFFFF" />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* 2. Success Hero Badge (Outer ring + Green Circle + White Check) */}
        <View style={styles.heroOuterRing}>
          <View style={styles.heroInnerCircle}>
            <Ionicons name="checkmark" size={48} color="#FFFFFF" />
          </View>
        </View>

        {/* 3. Welcome Texts */}
        <Text style={styles.title}>Welcome Onboard</Text>
        <Text style={styles.subtitle}>
          You're now ready to enjoy{"\n"}booking rides and exploring{"\n"}your
          community
        </Text>

        {/* 4. Feature List */}
        <View style={styles.featureList}>
          {renderFeatureItem("Verified account")}
          {renderFeatureItem("Secure & Trusted")}
          {renderFeatureItem("Safe Community")}
          {renderFeatureItem("Eco Friendly Ride")}
        </View>
      </View>

      {/* 5. Footer Buttons */}
      <View style={styles.footer}>
        <CustomButton
          text="Find a Ride"
          onPress={() => router.replace("/(passenger-tabs)" as Href)}
          style={styles.findRideBtn}
        />

        <CustomButton
          text="Go to Dashboard"
          textColor="#34A853"
          onPress={() => router.replace("/(passenger-tabs)" as Href)}
          style={styles.dashboardBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },

  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 20,
  },
  /* Hero Success Circle Styling */
  heroOuterRing: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 2,
    borderColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  heroInnerCircle: {
    width: 152,
    height: 152,
    borderRadius: 76,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "bold",
    fontSize: 24,
    color: "#111827",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "medium",
    fontSize: 13,
    color: "#111827",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 32,
  },
  /* Feature List */
  featureList: {
    gap: 14,
    alignSelf: "center",
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureIconContainer: {
    width: 27,
    height: 27,
    borderRadius: 50,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  featureText: {
    fontFamily: "medium",
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  /* Footer Buttons */
  footer: {
    gap: 12,
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  findRideBtn: {
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "bold",
  },

  dashboardBtn: {
    backgroundColor: "#green",
    borderWidth: 1,
    borderColor: "#34A853",
    color: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default WelcomeOnboard;
