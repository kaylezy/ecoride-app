import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../../components/button";
import { router } from "expo-router";

type OnboardingScreenProps = {
  onNext: () => void;
  onSkip: () => void;
};

const OnboardingScreen3 = ({ onNext, onSkip }: OnboardingScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* <View style={{ width: "100%", marginTop: -50 }}>
        <Backheader />
      </View> */}

      <View style={styles.body}>
        <Text style={styles.title}>
          Verified Riders {"\n"}
          <Text style={styles.titleAccent}> Trusted Journey</Text>
        </Text>
        <Text style={styles.subtitle}>
          Book affordable sheared rides while protecting {"\n"}our planet.
        </Text>
      </View>

      <Image
        source={require("../../../../assets/images/onboarding3-img.png")}
        style={styles.image}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>

        <CustomButton text="Get Started" onPress={() => {
            router.push('./choose-role')
        }} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    paddingHorizontal: 24,
    // paddingTop: 32,
    paddingBottom: 32,
  },
  image: {
    width: 272,
    height: 392,
    resizeMode: "contain",
  },
  body: {
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontFamily: "semibold",
    fontSize: 24,
    color: "#111827",
    textAlign: "center",
  },
  titleAccent: {
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#111827",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 16,
  },
  footer: {
    width: "100%",
    alignItems: "center",
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: "#D1D5DB",
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: "#34A853",
  },
});

export default OnboardingScreen3;
