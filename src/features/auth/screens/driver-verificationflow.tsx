import * as ImagePicker from "expo-image-picker";
import { Href, useRouter } from "expo-router";
import { useState } from "react";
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
  VehicleFormData,
  VehicleInfoModal,
} from "../components/driver-vehicle-information";
import { VerificationHeader } from "../components/driver-verification-header";
import IdentityCard from "../components/identityCard";

const DriverVerificationFlow = () => {
  const router = useRouter();

  // Document states
  const [driverLicenseUri, setDriverLicenseUri] = useState<string | null>(null);
  const [insuranceUri, setInsuranceUri] = useState<string | null>(null);
  const [selfieUri, setSelfieUri] = useState<string | null>(null);

  // Vehicle Form Modal state
  // const [isVehicleModalVisible, setIsVehicleModalVisible] = useState(false);
  // const [isVehicleInfoComplete, setIsVehicleInfoComplete] = useState(false);
  // const [vehicleForm, setVehicleForm] = useState<VehicleFormData>({
  //   make: "",
  //   model: "",
  //   year: "",
  //   number: "",
  //   colour: "",
  // });

  const handleOpenCamera = async (type: "license" | "insurance" | "selfie") => {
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
      const uri = result.assets[0].uri;
      if (type === "license") setDriverLicenseUri(uri);
      else if (type === "insurance") setInsuranceUri(uri);
      else if (type === "selfie") setSelfieUri(uri);
    }
  };

  // const handleSaveVehicleInfo = () => {
  //   if (!vehicleForm.make || !vehicleForm.model || !vehicleForm.number) {
  //     Alert.alert(
  //       "Incomplete Form",
  //       "Please fill in required vehicle details.",
  //     );
  //     return;
  //   }
  //   setIsVehicleInfoComplete(true);
  //   setIsVehicleModalVisible(false);
  // };

  const completedCount = [
    driverLicenseUri,
    // isVehicleInfoComplete,
    insuranceUri,
    selfieUri,
  ].filter(Boolean).length;

  const handleContinue = () => {
    if (completedCount < 4) {
      Alert.alert(
        "Incomplete Verification",
        "Please complete all document requirements.",
      );
      return;
    }
    router.push("/(auth)/(driver)/driver-vehicle-inspection" as Href);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Component */}
      <VerificationHeader
        onBack={() => router.back()}
        completedCount={completedCount}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.textHeader}>
          <Text style={styles.title}>Upload Document</Text>
          <Text style={styles.subTitle}>
            Please upload the following documents
          </Text>
        </View>

        {/* 2. Documents Cards */}
        <View style={styles.cardsContainer}>
          <IdentityCard
            type="driver-license"
            title="Driver's License"
            subtitle="Upload front & back"
            isCaptured={!!driverLicenseUri}
            onPressCheck={() => handleOpenCamera("license")}
          />
          {/* 
          <IdentityCard
            type="vehicle-reg"
            title="Vehicle Registration"
            subtitle="Upload document"
            isCaptured={isVehicleInfoComplete}
            onPressCheck={() => setIsVehicleModalVisible(true)}
          /> */}

          <IdentityCard
            type="insurance"
            title="Vehicle Registration, Road Worthiness & Insurance Certificate"
            subtitle="Upload document"
            isCaptured={!!insuranceUri}
            onPressCheck={() => handleOpenCamera("insurance")}
          />

          <IdentityCard
            type="selfie"
            title="Selfie Verification"
            subtitle="Take a selfie"
            isCaptured={!!selfieUri}
            onPressCheck={() => handleOpenCamera("selfie")}
          />

          <View style={{ marginTop: 16 }}>
            <IdentityCard
              type="security"
              title={"Your information is secured \n and encrypted"}
              subtitle=""
            />
          </View>
        </View>
      </ScrollView>

      {/* 3. Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.8}
          onPress={handleContinue}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Vehicle Information Form Modal Component */}
      {/* <VehicleInfoModal
        visible={isVehicleModalVisible}
        onClose={() => setIsVehicleModalVisible(false)}
        onSubmit={handleSaveVehicleInfo}
        formData={vehicleForm}
        setFormData={setVehicleForm}
      /> */}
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
  cardsContainer: {
    gap: 8,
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

export default DriverVerificationFlow;
