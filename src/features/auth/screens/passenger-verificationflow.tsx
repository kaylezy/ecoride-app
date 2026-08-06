import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { authApi } from "../../../features/auth/api/apiClient";
import IdentityCard from "../components/identityCard";

const PassengerVerificationFlow = () => {
  const router = useRouter();

  // "completed" status renders the checked box on IdentityCard
  const [nationalIdStatus, setNationalIdStatus] = useState<
    "idle" | "completed"
  >("idle");
  const [selfieStatus, setSelfieStatus] = useState<"idle" | "completed">(
    "idle",
  );

  const [nationalIdImage, setNationalIdImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null);
  const [selfieImage, setSelfieImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Continue");
  const [capturingType, setCapturingType] = useState<"id" | "selfie" | null>(
    null,
  );

  // Dynamic progress steps indicator based on document completion
  let activeSteps = 2;
  if (nationalIdStatus === "completed") activeSteps = 3;
  if (nationalIdStatus === "completed" && selfieStatus === "completed")
    activeSteps = 4;

  const handleOpenCamera = async (type: "id" | "selfie") => {
    if (loading) return;
    setCapturingType(type);

    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Camera access is required to take a picture.",
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        const selectedAsset = result.assets[0];
        if (type === "id") {
          setNationalIdImage(selectedAsset);
          setNationalIdStatus("completed"); // Automatically checks the box
        } else {
          setSelfieImage(selectedAsset);
          setSelfieStatus("completed"); // Automatically checks the box
        }
      }
    } catch (error) {
      Alert.alert("Camera Error", "Failed to open camera. Please try again.");
    } finally {
      setCapturingType(null);
    }
  };

  const handleContinue = async () => {
    if (!nationalIdImage || !selfieImage) {
      Alert.alert(
        "Missing Documents",
        "Please upload both your National ID and Selfie to continue.",
      );
      return;
    }

    setLoading(true);
    setLoadingText("Uploading documents...");

    try {
      const formData = new FormData();

      // Attach National ID document file
      const nationalIdName =
        nationalIdImage.uri.split("/").pop() || "nationalIdFront.jpg";
      const nationalIdType = nationalIdImage.mimeType || "image/jpeg";
      formData.append("nationalIdFront", {
        uri: nationalIdImage.uri,
        name: nationalIdName,
        type: nationalIdType,
      } as unknown as Blob);

      // Attach Selfie image file
      const selfieName = selfieImage.uri.split("/").pop() || "selfie.jpg";
      const selfieType = selfieImage.mimeType || "image/jpeg";
      formData.append("selfie", {
        uri: selfieImage.uri,
        name: selfieName,
        type: selfieType,
      } as unknown as Blob);

      // Upload files to document endpoint
      await authApi.uploadPassengerDocuments(formData);

      setLoadingText("Finalizing...");

      const userDataRaw = await AsyncStorage.getItem("userData");
      const currentUser = userDataRaw ? JSON.parse(userDataRaw) : {};
      await AsyncStorage.setItem(
        "userData",
        JSON.stringify({ ...currentUser, isVerified: true }),
      );

      router.replace("/(auth)/(passenger)/welcome-onboard");
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Could not submit verification. Please try again.";

      Alert.alert("Verification Error", message);
      setLoading(false);
      setLoadingText("Continue");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={[styles.backButton, loading && styles.disabledOpacity]}
            onPress={() => router.back()}
            disabled={loading}
          >
            <Ionicons name="chevron-back" size={20} color="#111827" />
          </TouchableOpacity>

          {/* Dynamic Progress Steps */}
          <View style={styles.stepsRow}>
            <View style={[styles.stepCircle, styles.stepCompleted]}>
              <Ionicons name="checkmark" size={12} color="#FFF" />
            </View>
            <View style={[styles.stepLine, styles.stepLineActive]} />

            <View style={[styles.stepCircle, styles.stepCompleted]}>
              <Ionicons name="checkmark" size={12} color="#FFF" />
            </View>

            <View
              style={[
                styles.stepLine,
                activeSteps >= 3 && styles.stepLineActive,
              ]}
            />
            <View
              style={[
                styles.stepCircle,
                activeSteps >= 3 && styles.stepCompleted,
              ]}
            >
              {activeSteps >= 3 && (
                <Ionicons name="checkmark" size={12} color="#FFF" />
              )}
            </View>

            <View
              style={[
                styles.stepLine,
                activeSteps >= 4 && styles.stepLineActive,
              ]}
            />
            <View
              style={[
                styles.stepCircle,
                activeSteps >= 4 && styles.stepCompleted,
              ]}
            >
              {activeSteps >= 4 && (
                <Ionicons name="checkmark" size={12} color="#FFF" />
              )}
            </View>

            <View style={styles.stepLine} />
            <View style={styles.stepCircle} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.textHeader}>
            <Text style={styles.title}>Verify your identity</Text>
            <Text style={styles.subTitle}>Please upload clear documents</Text>
          </View>

          <View style={styles.cardsContainer}>
            <View style={loading ? styles.disabledOpacity : undefined}>
              {capturingType === "id" ? (
                <View style={styles.cardLoadingContainer}>
                  <ActivityIndicator size="small" color="#34A853" />
                  <Text style={styles.cardLoadingText}>Opening Camera...</Text>
                </View>
              ) : (
                <IdentityCard
                  type="national-id"
                  title="National ID"
                  subtitle={
                    nationalIdStatus === "completed"
                      ? "Document attached"
                      : "Upload front document"
                  }
                  status={
                    nationalIdStatus === "completed"
                      ? "pending"
                      : nationalIdStatus
                  }
                  onPressCheck={() => handleOpenCamera("id")}
                />
              )}
            </View>

            <View style={loading ? styles.disabledOpacity : undefined}>
              {capturingType === "selfie" ? (
                <View style={styles.cardLoadingContainer}>
                  <ActivityIndicator size="small" color="#34A853" />
                  <Text style={styles.cardLoadingText}>Opening Camera...</Text>
                </View>
              ) : (
                <IdentityCard
                  type="selfie"
                  title="Selfie Verification"
                  subtitle={
                    selfieStatus === "completed"
                      ? "Photo captured"
                      : "Take a clear Selfie"
                  }
                  status={
                    selfieStatus === "completed" ? "pending" : selfieStatus
                  }
                  onPressCheck={() => handleOpenCamera("selfie")}
                />
              )}
            </View>

            <View style={styles.securityMargin}>
              <IdentityCard
                type="security"
                title={"Your information is secured \n and encrypted"}
                subtitle=""
              />
            </View>
          </View>
        </ScrollView>

        {/* Buttons Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.continueBtn, loading && styles.continueBtnDisabled]}
            activeOpacity={0.8}
            onPress={handleContinue}
            disabled={loading || capturingType !== null}
          >
            {loading ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text style={styles.continueBtnText}>{loadingText}</Text>
              </View>
            ) : (
              <Text style={styles.continueBtnText}>Continue</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.dashboardBtn, loading && styles.disabledOpacity]}
            activeOpacity={0.8}
            onPress={() => router.replace("/")}
            disabled={loading}
          >
            <Text style={styles.dashboardBtnText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 8,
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
  stepsRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 16,
  },
  stepCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCompleted: {
    backgroundColor: "#34A853",
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: "#34A853",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  textHeader: {
    marginBottom: 20,
    marginTop: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 6,
  },
  subTitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  cardsContainer: {
    gap: 12,
  },
  cardLoadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    gap: 10,
  },
  cardLoadingText: {
    color: "#6B7280",
    fontSize: 14,
    fontWeight: "500",
  },
  securityMargin: {
    marginTop: 12,
  },
  footer: {
    paddingVertical: 16,
    gap: 12,
  },
  continueBtn: {
    backgroundColor: "#34A853",
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  continueBtnDisabled: {
    opacity: 0.8,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  continueBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  dashboardBtn: {
    backgroundColor: "#FFFFFF",
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  dashboardBtnText: {
    color: "#34A853",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledOpacity: {
    opacity: 0.5,
  },
});

export default PassengerVerificationFlow;
