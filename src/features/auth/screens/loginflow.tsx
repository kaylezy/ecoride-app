import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import LoginForm from "../components/loginform";

const LoginFlow = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.welcome}>Welcome</Text>
          <Text style={styles.welcomeAccent}>Back!</Text>
          <Text style={styles.subtitle}>Login and continue {'\n'} your journey.</Text>
        </View>
        <Image
          source={require("../../../../assets/images/login-img.png")}
          style={styles.heroImage}
        />
      </View>

      <LoginForm
        onLogin={() => router.push("./")}
        onForgotPassword={() => router.push("/forgot-password")}
        onSignup={() => router.push("/signup")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    gap: 10,
  },
  welcome: {
    fontFamily: "medium",
    fontSize: 32,
    color: "#111827",
  },
  welcomeAccent: {
    fontFamily: "semibold",
    fontSize: 32,
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#111827",
    marginTop: 6,
  },
  heroImage: {
    width: 239,
    height: 159,
    resizeMode: "contain",
},
});

export default LoginFlow;
