import { Ionicons } from "@expo/vector-icons";
import { CameraView } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import {
  DRIVER_DOCUMENT_DEFINITIONS,
  DriverDocument,
  DriverDocumentId,
  getDriverDocuments,
  saveDriverDocumentUpload,
} from "../../../../lib/driverDocuments";

type DocumentTab = "verified" | "pending";

export default function VehicleDocumentsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DocumentTab>("verified");
  const [documents, setDocuments] = useState<DriverDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [cameraDocumentId, setCameraDocumentId] =
    useState<DriverDocumentId | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const loadDocuments = useCallback(async () => {
    try {
      setDocuments(await getDriverDocuments());
    } catch (error) {
      console.error("[VehicleDocumentsScreen] Failed to load documents:", error);
      Alert.alert(
        "Documents unavailable",
        "Your document statuses could not be loaded. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const verifiedDocuments = useMemo(
    () => documents.filter((document) => document.status === "verified"),
    [documents],
  );
  const pendingDocuments = useMemo(
    () =>
      documents.filter(
        (document) =>
          document.status === "pending" || document.status === "rejected",
      ),
    [documents],
  );
  const visibleDocuments =
    activeTab === "verified" ? verifiedDocuments : pendingDocuments;

  const savePickedDocument = async (
    documentId: DriverDocumentId,
    uri: string,
    fileSize?: number | null,
  ) => {
    if (fileSize && fileSize > 5 * 1024 * 1024) {
      Alert.alert("File too large", "Choose an image smaller than 5 MB.");
      return;
    }

    try {
      setDocuments(await saveDriverDocumentUpload(documentId, [uri]));
      setActiveTab("pending");
    } catch (error) {
      console.error(
        "[VehicleDocumentsScreen] Failed to save replacement document:",
        error,
      );
      Alert.alert(
        "Upload failed",
        "The selected document could not be saved. Please try again.",
      );
    }
  };

  const chooseImageSource = (documentId: DriverDocumentId) => {
    Alert.alert("Upload document", "Choose how to add the document.", [
      {
        text: "Take a photo",
        onPress: () => void pickDocument(documentId, "camera"),
      },
      {
        text: "Choose from photos",
        onPress: () => void pickDocument(documentId, "library"),
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const pickDocument = async (
    documentId: DriverDocumentId,
    source: "camera" | "library",
  ) => {
    try {
      if (source === "camera") {
        const permission =
          await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          Alert.alert(
            "Permission required",
            "Camera access is required to take a document photo.",
          );
          return;
        }

        setCameraReady(false);
        setCameraDocumentId(documentId);
        return;
      }

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Photo library access is required to select a document.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        quality: 0.8,
        mediaTypes: ["images"],
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        await savePickedDocument(documentId, asset.uri, asset.fileSize);
      }
    } catch (error) {
      console.error("[VehicleDocumentsScreen] Document picker failed:", error);
      Alert.alert(
        "Unable to select document",
        "Please try choosing the document again.",
      );
    }
  };

  const captureDocumentPhoto = async () => {
    if (!cameraRef.current || !cameraReady || !cameraDocumentId || capturing) {
      return;
    }

    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      setCameraDocumentId(null);
      await savePickedDocument(cameraDocumentId, photo.uri);
    } catch (error) {
      console.error(
        "[VehicleDocumentsScreen] Failed to capture document photo:",
        error,
      );
      Alert.alert(
        "Camera error",
        "The document photo could not be captured. Please try again.",
      );
    } finally {
      setCapturing(false);
    }
  };

  const closeCamera = () => {
    setCameraDocumentId(null);
    setCameraReady(false);
  };

  const uploadDocument = (documentId?: DriverDocumentId) => {
    if (documentId) {
      chooseImageSource(documentId);
      return;
    }

    Alert.alert(
      "Select a document",
      "Choose which document you want to upload.",
      [
        ...DRIVER_DOCUMENT_DEFINITIONS.map((document) => ({
          text: document.title,
          onPress: () => chooseImageSource(document.id),
        })),
        { text: "Cancel", style: "cancel" },
      ],
    );
  };

  const getStatusText = (document: DriverDocument) => {
    if (document.status === "verified") return "Verified";
    if (document.status === "pending") return "Under review";
    if (document.status === "rejected") {
      return document.reviewMessage || "Rejected - please re-upload";
    }
    return "Not uploaded";
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Vehicle Document</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "verified" && styles.activeTab]}
            onPress={() => setActiveTab("verified")}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === "verified" }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "verified" && styles.activeTabText,
              ]}
            >
              Verified ({verifiedDocuments.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "pending" && styles.activeTab]}
            onPress={() => setActiveTab("pending")}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === "pending" }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "pending" && styles.activeTabText,
              ]}
            >
              Pending ({pendingDocuments.length})
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {loading ? (
            <Text style={styles.emptyText}>Loading documents...</Text>
          ) : visibleDocuments.length ? (
            <View style={styles.documentList}>
              {visibleDocuments.map((document) => {
                const isVerified = document.status === "verified";
                const isRejected = document.status === "rejected";
                return (
                  <View key={document.id} style={styles.documentCard}>
                    <Ionicons
                      name="document-text-outline"
                      size={20}
                      color="#34A853"
                      style={styles.documentIcon}
                    />
                    <View style={styles.documentInfo}>
                      <Text style={styles.documentTitle}>{document.title}</Text>
                      <Text
                        style={[
                          styles.documentStatus,
                          isVerified && styles.verifiedText,
                          isRejected && styles.rejectedText,
                        ]}
                      >
                        {getStatusText(document)}
                      </Text>
                    </View>
                    {isVerified ? (
                      <View style={styles.statusIcon}>
                        <Ionicons
                          name="checkmark"
                          size={16}
                          color="#FFFFFF"
                        />
                      </View>
                    ) : isRejected ? (
                      <TouchableOpacity
                        style={styles.reuploadButton}
                        onPress={() => uploadDocument(document.id)}
                        accessibilityRole="button"
                      >
                        <Text style={styles.reuploadText}>Re-upload</Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.pendingBadge}>
                        <Text style={styles.pendingBadgeText}>Pending</Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name={
                  activeTab === "verified"
                    ? "document-text-outline"
                    : "time-outline"
                }
                size={28}
                color="#9CA3AF"
              />
              <Text style={styles.emptyText}>
                {activeTab === "verified"
                  ? "No verified documents yet."
                  : "No documents pending review."}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.uploadArea}
            onPress={() => uploadDocument()}
            accessibilityRole="button"
          >
            <Ionicons
              name="cloud-upload-outline"
              size={28}
              color="#1E6B38"
            />
            <Text style={styles.uploadTitle}>Upload New Document</Text>
            <Text style={styles.uploadHint}>JPG or PNG (Max 5MB)</Text>
          </TouchableOpacity>

          <View style={styles.infoCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={25}
              color="#238B4A"
            />
            <Text style={styles.infoText}>
              Keeping your documents up to date helps build trust and keeps your
              account active.
            </Text>
          </View>
        </ScrollView>
      </View>

      <Modal
        visible={cameraDocumentId !== null}
        animationType="slide"
        onRequestClose={closeCamera}
      >
        <View style={styles.cameraScreen}>
          <CameraView
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            facing="back"
            onCameraReady={() => setCameraReady(true)}
            onMountError={(event) => {
              console.error(
                "[VehicleDocumentsScreen] Camera failed to start:",
                event.message,
              );
              closeCamera();
              Alert.alert(
                "Camera unavailable",
                "The camera could not be started. Please try again.",
              );
            }}
          />
          <SafeAreaView style={styles.cameraControls}>
            <View style={styles.cameraHeader}>
              <TouchableOpacity
                style={styles.cameraCloseButton}
                onPress={closeCamera}
                accessibilityRole="button"
                accessibilityLabel="Close camera"
              >
                <Ionicons name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={styles.cameraTitle}>Take document photo</Text>
              <View style={styles.cameraHeaderSpacer} />
            </View>
            <TouchableOpacity
              style={[
                styles.captureButton,
                (!cameraReady || capturing) && styles.captureButtonDisabled,
              ]}
              onPress={() => void captureDocumentPhoto()}
              disabled={!cameraReady || capturing}
              accessibilityRole="button"
              accessibilityLabel="Take photo"
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1, paddingHorizontal: 18 },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  headerSpacer: { width: 36 },
  tabs: { flexDirection: "row", gap: 20, marginBottom: 14 },
  tab: {
    minHeight: 32,
    width: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: { backgroundColor: "#34A853", borderColor: "#34A853" },
  tabText: { fontFamily: "semibold", fontSize: 14, color: "#6B7280" },
  activeTabText: { color: "#FFFFFF" },
  content: { flexGrow: 1, paddingBottom: 22 },
  documentList: { gap: 7 },
  documentCard: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  documentIcon: { marginHorizontal: 7 },
  documentInfo: { flex: 1, marginLeft: 9 },
  documentTitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
  },
  documentStatus: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#7B8491",
    marginTop: 3,
  },
  verifiedText: { color: "#34A853" },
  rejectedText: { color: "#DC2626" },
  statusIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#34A853",
    alignItems: "center",
    justifyContent: "center",
  },
  pendingBadge: {
    borderRadius: 10,
    backgroundColor: "#FFF7E6",
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  pendingBadgeText: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#B7791F",
  },
  reuploadButton: {
    borderRadius: 9,
    backgroundColor: "#FFF0F1",
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  reuploadText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#DC2626",
  },
  emptyState: {
    minHeight: 110,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyText: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },
  uploadArea: {
    minHeight: 124,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },
  uploadTitle: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#111827",
    marginTop: 7,
  },
  uploadHint: {
    fontFamily: "regular",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  infoCard: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#EFF8F1",
    borderWidth: 1,
    borderColor: "#D1DDD5",
    borderRadius: 11,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginTop: 36,
  },
  infoText: {
    flex: 1,
    fontFamily: "regular",
    fontSize: 14,
    lineHeight: 15,
    color: "#7B8491",
  },
  cameraScreen: {
    flex: 1,
    backgroundColor: "#000000",
  },
  cameraControls: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  cameraHeader: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cameraCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  cameraTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  cameraHeaderSpacer: {
    width: 40,
  },
  captureButton: {
    alignSelf: "center",
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#FFFFFF",
  },
});
