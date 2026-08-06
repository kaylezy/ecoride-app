import { Image, StyleSheet, Text, View } from "react-native";
import CustomButton from "../../../components/button";

type PasswordResetCompleteFormProps = {
  onLogin: () => void;
};

const PasswordResetCompleteForm = ({
  onLogin,
}: PasswordResetCompleteFormProps) => {
  return (
    <View style={styles.form}>
      <View style={styles.checkmarkContainer}>
        <View style={styles.checkmarkCircle}>
          <Image
            source={require("../../../../assets/images/checked.png")}
            style={{ width: 174, height: 174, resizeMode: "contain" }}
          />
        </View>
      </View>

      <Text style={styles.title}>Password Reset {"\n"} Complete</Text>
      <Text style={styles.subtitle}>
        Your new password has been set, {"\n"} you can now proceed to login.
      </Text>

      <CustomButton
        style={styles.custombutton}
        text="Log in"
        onPress={onLogin}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    width: "100%",
    alignItems: "center",
    paddingTop: 60,
  },
  checkmarkContainer: {
    marginBottom: 32,
  },
  checkmarkCircle: {
    width: 190,
    height: 190,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontFamily: "bold",
    fontSize: 28,
    color: "#111827",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#4B5563",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 60,
    paddingHorizontal: 20,
  },
  custombutton: {
    marginTop: 80,
  },
});

export default PasswordResetCompleteForm;
