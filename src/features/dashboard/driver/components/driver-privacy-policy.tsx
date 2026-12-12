import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const POLICY_ITEMS = [
  "Information we collect",
  "How we use your information",
  "How your data is shared",
  "Data retention & account deletion",
  "Location data practices",
  "Security measures",
];

const DriverPrivacyPolicy = () => {
  const router = useRouter();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [accepted, setAccepted] = useState(false);

  const hasAcceptedText = useMemo(
    () =>
      "By tapping 'Accept & Continue', you confirm that you have read and agree to our Privacy Policy.",
    [],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={22} color="#111827" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Privacy Policy</Text>

          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 80 }}>
            <View style={styles.introBlock}>
              <Text style={styles.introTitle}>
                Your privacy{"\n"} matters to us
              </Text>
              <Text style={styles.introBody}>
                Please review and accept our {"\n"} Privacy Policy.
              </Text>
            </View>

            <View style={styles.iconBadgeWrap}>
              <View style={styles.iconBadge}>
                <Image
                  style={{ resizeMode: "cover", height: 120, width: 140 }}
                  source={require("../../../../../assets/images/privacy-icon.png")}
                />
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>What this policy covers</Text>

          <View style={styles.accordionCard}>
            {POLICY_ITEMS.map((item, index) => {
              const isOpen = expandedIndex === index;

              return (
                <Pressable
                  key={item}
                  style={[
                    styles.accordionRow,
                    index === POLICY_ITEMS.length - 1 && styles.lastRow,
                    isOpen && styles.accordionRowOpen,
                  ]}
                  onPress={() =>
                    setExpandedIndex((prev) => (prev === index ? null : index))
                  }
                >
                  <Text style={styles.accordionLabel}>{item}</Text>
                  <Ionicons
                    name={isOpen ? "chevron-up" : "chevron-down"}
                    size={18}
                    color="#6B7280"
                  />
                </Pressable>
              );
            })}
          </View>

          <View style={styles.acceptRow}>
            <Pressable
              style={styles.checkbox}
              onPress={() => setAccepted((prev) => !prev)}
            >
              {accepted ? (
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              ) : null}
            </Pressable>
            <Text style={styles.acceptText}>{hasAcceptedText}</Text>
          </View>

          <TouchableOpacity
            style={[styles.doneButton, !accepted && styles.doneButtonDisabled]}
            disabled={!accepted}
            onPress={() => router.back()}
          >
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </ScrollView>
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
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  headerSpacer: {
    width: 36,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  introBlock: {
    marginTop: 4,
    marginBottom: 14,
    paddingRight: 8,
  },
  introTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    lineHeight: 28,
  },
  introBody: {
    marginTop: 8,
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  iconBadgeWrap: {
    alignItems: "center",
    marginBottom: 14,
  },
  iconBadge: {
    width: 100,
    height: 150,
    borderRadius: 28,

    justifyContent: "center",
    alignItems: "center",

    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginTop: 8,
    marginBottom: 10,
  },
  accordionCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  accordionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  accordionRowOpen: {
    backgroundColor: "#F8FAFC",
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  accordionLabel: {
    flex: 1,
    fontSize: 14,
    color: "#111827",
    marginRight: 12,
  },
  acceptRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 18,
    gap: 10,
    padding: 6,
    backgroundColor: "#34a85329",
    borderRadius: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: "#34A853",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  acceptText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: "#3e3e3f",
    padding: 6,
  },
  doneButton: {
    backgroundColor: "#34A853",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  doneButtonDisabled: {
    opacity: 1.5,
  },
  doneButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});

export default DriverPrivacyPolicy;
