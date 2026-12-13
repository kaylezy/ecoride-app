import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Href, useRouter } from "expo-router";
import { useState } from "react";
import {
  DriverDocument,
  saveDriverDocuments,
} from "../../../lib/driverDocuments";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VerificationHeader } from "../components/driver-verification-header";
import IdentityCard from "../components/identityCard";

type DocumentType =
  | "vehicle-license"
  | "proof-of-ownership"
  | "road-worthiness"
  | "insurance";

const documentOrder: DocumentType[] = [
  "vehicle-license",
  "proof-of-ownership",
  "road-worthiness",
  "insurance",
];

const documentLabels: Record<DocumentType, string> = {
  "vehicle-license": "Vehicle License",
  "proof-of-ownership": "Vehicle Registration",
  "road-worthiness": "Road Worthiness",
  insurance: "Insurance Certificate",
};

const DriverVerificationFlow = () => {
  const router = useRouter();

  const [driverLicenseFrontUri, setDriverLicenseFrontUri] = useState<
    string | null
  >(null);
  const [driverLicenseBackUri, setDriverLicenseBackUri] = useState<
    string | null
  >(null);
  const [selfieUri, setSelfieUri] = useState<string | null>(null);
  const [isVehicleDocumentsVisible, setIsVehicleDocumentsVisible] =
    useState(false);
  const [documents, setDocuments] = useState<
    Record<DocumentType, ImagePicker.ImagePickerAsset | null>
  >({
    "vehicle-license": null,
    "proof-of-ownership": null,
    "road-worthiness": null,
    insurance: null,
  });

  const vehicleDocumentsComplete =
    Object.values(documents).filter(Boolean).length === 4;
  const driverLicenseComplete = Boolean(
    driverLicenseFrontUri && driverLicenseBackUri,
  );
  const completedCount = [
    driverLicenseComplete,
    vehicleDocumentsComplete,
    selfieUri,
  ].filter(Boolean).length;

  const openCamera = async (): Promise<string | null> => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Camera access is required to take a picture.",
      );
      return null;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    return !result.canceled && result.assets[0]
      ? result.assets[0].uri
      : null;
  };

  const captureLicenseSide = async (side: "front" | "back") => {
    const uri = await openCamera();
    if (!uri) return;

    if (side === "front") setDriverLicenseFrontUri(uri);
    else setDriverLicenseBackUri(uri);
  };

  const handleLicenseCapture = () => {
    if (!driverLicenseFrontUri) {
      void captureLicenseSide("front");
      return;
    }

    if (!driverLicenseBackUri) {
      void captureLicenseSide("back");
      return;
    }

    Alert.alert(
      "Driver's License",
      "Both sides are uploaded. Choose a side to replace.",
      [
        {
          text: "Replace front",
          onPress: () => void captureLicenseSide("front"),
        },
        {
          text: "Replace back",
          onPress: () => void captureLicenseSide("back"),
        },
        { text: "Cancel", style: "cancel" },
      ],
    );
  };

  const handleSelfieCapture = async () => {
    const uri = await openCamera();
    if (uri) setSelfieUri(uri);
  };

  const setDocument = (
    type: DocumentType,
    asset: ImagePicker.ImagePickerAsset,
  ) => {
    setDocuments((current) => ({ ...current, [type]: asset }));
  };

  const removeDocument = (type: DocumentType) => {
    setDocuments((current) => ({ ...current, [type]: null }));
  };

  const openDocumentCamera = async (type: DocumentType) => {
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
      mediaTypes: ["images"],
    });

    if (!result.canceled && result.assets[0]) {
      setDocument(type, result.assets[0]);
    }
  };

  const openDocumentGallery = async (type: DocumentType) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Photo library access is required to upload a document.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
      mediaTypes: ["images"],
    });

    if (!result.canceled && result.assets[0]) {
      setDocument(type, result.assets[0]);
    }
  };

  const chooseUploadMethod = (type: DocumentType) => {
    Alert.alert(documentLabels[type], "Choose how to upload", [
      { text: "Take a photo", onPress: () => openDocumentCamera(type) },
      { text: "Choose from mobile", onPress: () => openDocumentGallery(type) },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const getNextMissingDocument = (): DocumentType => {
    return (
      documentOrder.find((docType) => !documents[docType]) ?? "vehicle-license"
    );
  };

  const formatFileSize = (asset: ImagePicker.ImagePickerAsset) => {
    if (!asset.fileSize) return "Image";
    const megabytes = asset.fileSize / (1024 * 1024);
    return megabytes < 1
      ? `${Math.max(1, Math.round(asset.fileSize / 1024))} KB`
      : `${megabytes.toFixed(1)} MB`;
  };

  const handleContinue = async () => {
    if (completedCount < 3) {
      Alert.alert(
        "Incomplete Verification",
        "Please complete all document requirements.",
      );
      return;
    }

    const driverDocuments: DriverDocument[] = [
      {
        id: "drivers-license",
        title: "Driver's License",
        status: "pending",
        fileUris: [driverLicenseFrontUri, driverLicenseBackUri].filter(
          (uri): uri is string => Boolean(uri),
        ),
      },
      {
        id: "vehicle-registration",
        title: "Vehicle Registration",
        status: "pending",
        fileUris: documents["proof-of-ownership"]?.uri
          ? [documents["proof-of-ownership"].uri]
          : [],
      },
      {
        id: "insurance-certificate",
        title: "Insurance Certificate",
        status: "pending",
        fileUris: documents.insurance?.uri ? [documents.insurance.uri] : [],
      },
      {
        id: "road-worthiness",
        title: "Road Worthiness",
        status: "pending",
        fileUris: documents["road-worthiness"]?.uri
          ? [documents["road-worthiness"].uri]
          : [],
      },
    ];

    try {
      await saveDriverDocuments(driverDocuments);
      router.push("/(auth)/(driver)/driver-application-submitted" as Href);
    } catch (error) {
      console.error(
        "[DriverVerificationFlow] Failed to save driver documents:",
        error,
      );
      Alert.alert(
        "Documents not saved",
        "Your uploaded documents could not be saved. Please try again.",
      );
    }
  };

  const uploadedVehicleCount = Object.values(documents).filter(Boolean).length;

  return (
    <SafeAreaView style={styles.container}>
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

        <View style={styles.cardsContainer}>
          <IdentityCard
            type="driver-license"
            title="Driver's License"
            subtitle={
              driverLicenseComplete
                ? "Front & back uploaded"
                : driverLicenseFrontUri
                  ? "Front captured - tap to capture back"
                  : "Upload front & back"
            }
            isCaptured={driverLicenseComplete}
            onPressCheck={handleLicenseCapture}
          />

          <IdentityCard
            type="vehicle-reg"
            title="Vehicle Registration, Road Worthiness & Insurance Certificate"
            subtitle={
              uploadedVehicleCount > 0
                ? `${uploadedVehicleCount}/4 documents uploaded`
                : "Upload document"
            }
            isCaptured={vehicleDocumentsComplete}
            onPressCheck={() => setIsVehicleDocumentsVisible(true)}
          />

          <IdentityCard
            type="selfie"
            title="Selfie Verification"
            subtitle="Take a selfie"
            isCaptured={!!selfieUri}
            onPressCheck={handleSelfieCapture}
          />

          <View style={{ marginTop: 16 }}>
            <IdentityCard
              type="security"
              title="Your information is secured and encrypted"
              subtitle=""
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.8}
          onPress={handleContinue}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={isVehicleDocumentsVisible}
        animationType="slide"
        onRequestClose={() => setIsVehicleDocumentsVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.modalBackButton}
              onPress={() => setIsVehicleDocumentsVisible(false)}
            >
              <Feather name="chevron-left" size={20} color="#111827" />
            </TouchableOpacity>

            <View style={styles.modalSteps}>
              {documentOrder.map((docType) => {
                const isUploaded = Boolean(documents[docType]);
                return (
                  <View
                    key={docType}
                    style={[
                      styles.modalStepBar,
                      isUploaded && styles.modalStepBarActive,
                    ]}
                  />
                );
              })}
            </View>

            <View style={styles.modalHeaderSpacer} />
          </View>

          <ScrollView
            contentContainerStyle={styles.modalScrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.modalTitle}>Upload document</Text>

            <TouchableOpacity
              style={styles.uploadArea}
              activeOpacity={0.8}
              onPress={() => chooseUploadMethod(getNextMissingDocument())}
            >
              <Feather
                name="upload"
                size={28}
                color="#1E6B38"
                style={styles.cloudIcon}
              />
              <Text style={styles.uploadAreaTitle}>Upload New Document</Text>
              <Text style={styles.uploadAreaText}>
                {uploadedVehicleCount === 0
                  ? "(Browse)"
                  : "JPG, PNG or PDF (Max 5MB)"}
              </Text>
            </TouchableOpacity>

            <View style={styles.modalCardsContainer}>
              {documentOrder.map((type, index) => {
                const asset = documents[type];
                const isFirstUnuploaded =
                  uploadedVehicleCount === 0 && index === 0;

                return (
                  <TouchableOpacity
                    key={type}
                    activeOpacity={0.8}
                    onPress={() => chooseUploadMethod(type)}
                    style={[
                      styles.documentCard,
                      asset && styles.documentCardUploaded,
                      isFirstUnuploaded && styles.documentCardHighlighted,
                    ]}
                  >
                    <View style={styles.documentLeft}>
                      <View
                        style={[
                          styles.documentIcon,
                          asset && styles.documentIconUploaded,
                        ]}
                      >
                        <Feather
                          name="file-text"
                          size={20}
                          color={asset ? "#34A853" : "#6B7280"}
                        />
                      </View>

                      {asset ? (
                        <View style={styles.documentTextWrapper}>
                          <Text style={styles.documentTitle}>
                            {documentLabels[type]}
                          </Text>
                          <View style={styles.documentStatusRow}>
                            <Text style={styles.fileSize}>
                              {formatFileSize(asset)}
                            </Text>
                            <View style={styles.completedBadge}>
                              <Feather
                                name="check-circle"
                                size={12}
                                color="#34A853"
                              />
                              <Text style={styles.completedText}>
                                Completed
                              </Text>
                            </View>
                          </View>
                        </View>
                      ) : (
                        <View style={styles.beforeUploadRow}>
                          <Text style={styles.beforeUploadTitle}>
                            {documentLabels[type]}
                          </Text>
                          <Text style={styles.beforeUploadSize}>
                            0 MB / 20 MB
                          </Text>
                        </View>
                      )}
                    </View>

                    {asset && (
                      <View style={styles.documentActions}>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => chooseUploadMethod(type)}
                          hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                        >
                          <Feather name="upload" size={17} color="#111827" />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => removeDocument(type)}
                          hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                        >
                          <Feather name="trash-2" size={17} color="#374151" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.continueBtn}
              activeOpacity={0.8}
              onPress={() => {
                if (!vehicleDocumentsComplete) {
                  Alert.alert(
                    "Incomplete Upload",
                    "Please upload all four vehicle documents.",
                  );
                  return;
                }
                setIsVehicleDocumentsVisible(false);
              }}
            >
              <Text style={styles.continueBtnText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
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
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  modalHeader: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalBackButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  modalHeaderSpacer: {
    width: 36,
  },
  modalSteps: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 14,
  },
  modalStepBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E5E7EB",
  },
  modalStepBarActive: {
    backgroundColor: "#34A853",
  },
  modalScrollContent: {
    paddingBottom: 16,
  },
  modalTitle: {
    fontFamily: "bold",
    fontSize: 22,
    color: "#111827",
    textAlign: "center",
    marginVertical: 16,
  },
  uploadArea: {
    height: 168,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  cloudIcon: {
    marginBottom: 8,
  },
  uploadAreaTitle: {
    color: "#111827",
    fontFamily: "semibold",
    fontSize: 14,
  },
  uploadAreaText: {
    color: "#6B7280",
    fontFamily: "medium",
    fontSize: 12,
    marginTop: 4,
  },
  modalCardsContainer: {
    gap: 10,
  },
  documentCard: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
  },
  documentCardHighlighted: {
    borderColor: "#86EFAC",
  },
  documentCardUploaded: {
    borderColor: "#D1D5DB",
  },
  documentLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  documentIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  documentIconUploaded: {
    backgroundColor: "#F0FDF4",
  },
  beforeUploadRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 4,
  },
  beforeUploadTitle: {
    color: "#4B5563",
    fontFamily: "medium",
    fontSize: 14,
  },
  beforeUploadSize: {
    color: "#9CA3AF",
    fontFamily: "regular",
    fontSize: 12,
  },
  documentTextWrapper: {
    flex: 1,
  },
  documentTitle: {
    color: "#111827",
    fontFamily: "semibold",
    fontSize: 14,
  },
  documentStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 4,
  },
  fileSize: {
    color: "#6B7280",
    fontFamily: "regular",
    fontSize: 12,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  completedText: {
    color: "#34A853",
    fontFamily: "medium",
    fontSize: 12,
  },
  documentActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginLeft: 8,
  },
  actionButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  modalFooter: {
    paddingVertical: 12,
  },
});

export default DriverVerificationFlow;
