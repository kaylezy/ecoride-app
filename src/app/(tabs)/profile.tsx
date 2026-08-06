// import { StyleSheet, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function ProfileScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Profile</Text>
//         <Text style={styles.subtitle}>
//           Manage your account, saved rides, and payment details.
//         </Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#FFFFFF" },
//   content: { flex: 1, padding: 24 },
//   title: {
//     fontFamily: "bold",
//     fontSize: 28,
//     color: "#111827",
//     marginBottom: 12,
//   },
//   subtitle: { fontFamily: "medium", fontSize: 16, color: "#4B5563" },
// });

import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProfileScreen } from "../../features/dashboard";

export default function PassengerRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ProfileScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
