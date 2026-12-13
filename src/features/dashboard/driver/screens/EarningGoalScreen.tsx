import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const WEEKLY_PROGRESS = 61;
const MONTHLY_PROGRESS = 57;
const STREAK_DAYS = [
  { day: "M", completed: true },
  { day: "T", completed: true },
  { day: "W", completed: true },
  { day: "T", completed: true },
  { day: "F", completed: true },
  { day: "S", completed: false },
  { day: "S", completed: false },
];

export default function EarningGoalScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.page}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back to wallet"
          >
            <Ionicons name="chevron-back" size={21} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Earning Goal</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.push("/notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={18} color="#34A853" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.todayCard}>
            <View>
              <Text style={styles.todayLabel}>Today&apos;s Earnings</Text>
              <Text style={styles.todayAmount}>₦ 27,850.00</Text>
              <Text style={styles.encouragement}>
                You&apos;re doing great! 🔥
              </Text>
            </View>
            <Ionicons name="locate-outline" size={29} color="#FFFFFF" />
          </View>

          <GoalProgress
            title="Weekly Goal"
            goal="₦ 30,000.00"
            earned="₦ 18,450.00"
            progress={WEEKLY_PROGRESS}
          />

          <GoalProgress
            title="Monthly Goal"
            goal="₦ 120,000.00"
            earned="₦ 68,200.00"
            progress={MONTHLY_PROGRESS}
          />

          <View style={styles.streakCard}>
            <View style={styles.streakHeader}>
              <View>
                <Text style={styles.sectionTitle}>Streak</Text>
                <Text style={styles.streakLength}>🔥 7 Days</Text>
              </View>
            </View>
            <Text style={styles.streakDescription}>
              Keep it up! Complete 3 more trips tomorrow to end your streak.
            </Text>
            <View style={styles.streakDays}>
              {STREAK_DAYS.map(({ day, completed }, index) => (
                <View key={`${day}-${index}`} style={styles.streakDay}>
                  <View
                    style={[
                      styles.streakDot,
                      completed && styles.completedStreakDot,
                    ]}
                  >
                    {completed && (
                      <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                    )}
                  </View>
                  <Text style={styles.streakDayLabel}>{day}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.benefitCard}>
            <View style={styles.giftIcon}>
              <View style={styles.giftBowLeft} />
              <View style={styles.giftBowRight} />
              <View style={styles.giftLid}>
                <View style={styles.giftRibbon} />
              </View>
              <View style={styles.giftBox}>
                <View style={styles.giftRibbon} />
              </View>
            </View>
            <View style={styles.benefitText}>
              <Text style={styles.benefitTitle}>Goal Benefits</Text>
              <Text style={styles.benefitDescription}>
                Achieve your weekly goal 3 times this month and earn N5000 bonus
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

interface GoalProgressProps {
  title: string;
  goal: string;
  earned: string;
  progress: number;
}

function GoalProgress({ title, goal, earned, progress }: GoalProgressProps) {
  return (
    <View style={styles.goalSection}>
      <Text style={styles.goalTitle}>{title}</Text>
      <Text style={styles.goalAmount}>{goal}</Text>
      <View
        style={styles.progressTrack}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: progress }}
      >
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
      <View style={styles.goalSummary}>
        <Text style={styles.earnedAmount}>{earned} earned</Text>
        <Text style={styles.progressPercent}>{progress}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FEF5" },
  page: { flex: 1 },
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  headerButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8ECEE",
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
  },
  headerTitle: { fontFamily: "bold", fontSize: 16, color: "#111827" },
  content: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 20 },
  todayCard: {
    minHeight: 82,
    borderRadius: 9,
    backgroundColor: "#31A957",
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  todayLabel: { fontFamily: "bold", fontSize: 14, color: "#FFFFFF" },
  todayAmount: {
    fontFamily: "bold",
    fontSize: 20,
    color: "#FFFFFF",
    marginTop: 6,
  },
  encouragement: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#FFFFFF",
    marginTop: 2,
  },
  goalSection: { marginBottom: 10 },
  goalTitle: { fontFamily: "semibold", fontSize: 14, color: "#7A828B" },
  goalAmount: {
    fontFamily: "medium",
    fontSize: 15,
    color: "#202428",
    marginTop: 8,
    marginBottom: 5,
  },
  progressTrack: {
    height: 9,
    borderRadius: 5,
    backgroundColor: "#D2D4D3",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: "#31A957",
  },
  goalSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  earnedAmount: { fontFamily: "regular", fontSize: 14, color: "#666E75" },
  progressPercent: { fontFamily: "semibold", fontSize: 12, color: "#31A957" },
  streakCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDE3E0",
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingTop: 9,
    paddingBottom: 7,
    marginTop: 10,
    marginBottom: 9,
  },
  streakHeader: { flexDirection: "row", alignItems: "center" },
  sectionTitle: { fontFamily: "medium", fontSize: 14, color: "#202428" },
  streakLength: {
    fontFamily: "semibold",
    fontSize: 14,
    color: "#202428",
    marginTop: 6,
  },
  streakDescription: {
    fontFamily: "regular",
    fontSize: 14,
    lineHeight: 14,
    color: "#858D95",
    marginTop: 10,
    marginBottom: 6,
  },
  streakDays: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 2,
  },
  streakDay: { alignItems: "center", gap: 2 },
  streakDot: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#42B564",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  completedStreakDot: {
    backgroundColor: "#31A957",
    borderColor: "#31A957",
  },
  streakDayLabel: {
    fontFamily: "medium",
    fontSize: 12,
    color: "#30363A",
  },
  benefitCard: {
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDE3E0",
    backgroundColor: "#EFF8F1",
  },
  giftIcon: {
    width: 32,
    height: 31,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  giftBowLeft: {
    position: "absolute",
    top: 0,
    left: 8,
    width: 8,
    height: 7,
    borderWidth: 2,
    borderColor: "#F05C69",
    borderRadius: 6,
    transform: [{ rotate: "25deg" }],
  },
  giftBowRight: {
    position: "absolute",
    top: 0,
    right: 8,
    width: 8,
    height: 7,
    borderWidth: 2,
    borderColor: "#F05C69",
    borderRadius: 6,
    transform: [{ rotate: "-25deg" }],
  },
  giftLid: {
    width: 26,
    height: 6,
    backgroundColor: "#37AA5A",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  giftBox: {
    width: 22,
    height: 17,
    backgroundColor: "#37AA5A",
    alignItems: "center",
  },
  giftRibbon: { width: 4, height: "100%", backgroundColor: "#F05C69" },
  benefitText: { flex: 1 },
  benefitTitle: {
    fontFamily: "semibold",
    fontSize: 12,
    color: "#202428",
    marginBottom: 8,
  },
  benefitDescription: {
    fontFamily: "semibold",
    fontSize: 12,
    lineHeight: 13,
    color: "#858D95",
  },
});
