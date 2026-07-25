import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Pressable, View } from "react-native";

const Header = () => {
  return (
    <View
      style={{
        flexDirection: "row",
        // alignItems: "center",
        // justifyContent: "space-between",
        marginBottom: -50,
      }}
    >
      <Pressable
        onPress={() => {
          router.back();
        }}
        style={{
          backgroundColor: "white",
          height: 32,
          width: 32,
          alignItems: "center",
          borderRadius: 16,
          justifyContent: "center",
        }}
      >
        <MaterialIcons name="keyboard-arrow-left" size={30} color="#34A853" />
      </Pressable>

      <View />
    </View>
  );
};

export default Header;
