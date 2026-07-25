import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OnboardingScreen1 from "../components/onboardingScreen1";
import OnboardingScreen2 from "../components/onboardingScreen2";
import OnboardingScreen3 from "../components/onboardingScreen3";

const OnboardingFlow = () => {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    setStep((current) => Math.min(current + 1, 3));
  };

  const handleSkip = () => {
    router.push("./login");
  };

  return (
    <SafeAreaView style={styles.container}>
      {step === 1 && (
        <OnboardingScreen1 onNext={handleNext} onSkip={handleSkip} />
      )}
      {step === 2 && (
        <OnboardingScreen2 onNext={handleNext} onSkip={handleSkip} />
      )}
      {step === 3 && (
        <OnboardingScreen3 onNext={handleSkip} onSkip={handleSkip} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default OnboardingFlow;
