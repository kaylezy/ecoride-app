// import MaterialIcons from "@expo/vector-icons/MaterialIcons";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useRouter } from "expo-router";
// import { useState } from "react";
// import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import CustomButton from "../../components/button";
// import { authApi } from "../../features/auth/api/apiClient";

// type RoutePath = "/passenger-role" | "/driver-role" | "/corporate";

// type Role = {
//   id: "passenger" | "driver" | "corporate";
//   title: string;
//   subtitle: string;
//   image: any;
//   route: RoutePath;
// };

// const roles: Role[] = [
//   {
//     id: "passenger",
//     title: "Passenger",
//     subtitle: "Book rides and enjoy safe trip",
//     image: require("../../../assets/images/passenger.png"),
//     route: "/passenger-role",
//   },
//   {
//     id: "driver",
//     title: "Driver",
//     subtitle: "Earn money by driving",
//     image: require("../../../assets/images/bg-car-image.png"),
//     route: "/driver-role",
//   },
//   {
//     id: "corporate",
//     title: "Corporate",
//     subtitle: "Manage company commuting",
//     image: require("../../../assets/images/corporate.png"),
//     route: "/corporate",
//   },
// ];

// export default function ChooseRole() {
//   const router = useRouter();
//   const [selectedRole, setSelectedRole] = useState<Role["id"] | null>(null);
//   const [loading, setLoading] = useState(false);

//   const handleContinue = async () => {
//     if (!selectedRole) return;

//     if (selectedRole === "corporate") {
//       router.push("/corporate");
//       return;
//     }

//     setLoading(true);
//     try {
//       const formattedRole = selectedRole.toUpperCase();
//       const response = await authApi.selectRole({ role: formattedRole });

//       if (!response.success) {
//         Alert.alert("Role error", response.message || "Could not select role.");
//         return;
//       }

//       const userDataRaw = await AsyncStorage.getItem("userData");
//       const currentUser = userDataRaw ? JSON.parse(userDataRaw) : {};
//       const updatedUser = {
//         ...currentUser,
//         role: formattedRole,
//       };
//       await AsyncStorage.setItem("userData", JSON.stringify(updatedUser));

//       if (formattedRole === "DRIVER") {
//         router.push("/driver-role");
//       } else {
//         router.push("/passenger-role");
//       }
//     } catch (error: any) {
//       const message =
//         error.response?.data?.message ||
//         error.message ||
//         "Could not select role. Please try again.";
//       Alert.alert("Role error", message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.topRow}>
//         <Pressable style={styles.backButton} onPress={() => router.back()}>
//           <MaterialIcons name="keyboard-arrow-left" size={28} color="#111827" />
//         </Pressable>
//       </View>

//       <View style={styles.header}>
//         <Text style={styles.title}>Choose your role</Text>
//         <Text style={styles.subtitle}>How will you use EcoRide?</Text>
//       </View>

//       <View style={styles.cards}>
//         {roles.map((role) => {
//           const isSelected = selectedRole === role.id;
//           return (
//             <Pressable
//               key={role.id}
//               style={[styles.card, isSelected && styles.cardSelected]}
//               onPress={() => setSelectedRole(role.id)}
//               android_ripple={{ color: "#E5E7EB" }}
//             >
//               <Image source={role.image} style={styles.image} />
//               <View style={styles.cardText}>
//                 <Text style={styles.cardTitle}>{role.title}</Text>
//                 <Text style={styles.cardSubtitle}>{role.subtitle}</Text>
//               </View>
//               <View
//                 style={[
//                   styles.checkCircle,
//                   isSelected && styles.checkCircleSelected,
//                 ]}
//               >
//                 {isSelected ? (
//                   <MaterialIcons name="check" size={20} color="#FFFFFF" />
//                 ) : (
//                   <View style={styles.emptyCircle} />
//                 )}
//               </View>
//             </Pressable>
//           );
//         })}
//       </View>

//       <View style={styles.footer}>
//         <CustomButton
//           text={loading ? "Saving role..." : "Continue"}
//           onPress={handleContinue}
//           style={styles.continueButton}
//           disabled={!selectedRole || loading}
//         />
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//     padding: 24,
//   },
//   topRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 24,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 14,
//     backgroundColor: "#FFFFFF",
//     alignItems: "center",
//     justifyContent: "center",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//   },
//   header: {
//     marginBottom: 24,
//   },
//   title: {
//     fontFamily: "semibold",
//     fontSize: 28,
//     color: "#111827",
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontFamily: "medium",
//     fontSize: 16,
//     color: "#111827",
//   },
//   cards: {
//     flex: 1,
//     gap: 16,
//   },
//   card: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#E5E7EB",
//     borderRadius: 16,
//     padding: 16,
//     backgroundColor: "#F9FAFB",
//   },
//   cardSelected: {
//     borderColor: "#34A853",
//     backgroundColor: "#ECFDF3",
//   },
//   image: {
//     width: 72,
//     height: 72,
//     borderRadius: 16,
//     resizeMode: "contain",
//     marginRight: 16,
//   },
//   cardText: {
//     flex: 1,
//   },
//   cardTitle: {
//     fontFamily: "bold",
//     fontSize: 18,
//     color: "#111827",
//     marginBottom: 6,
//   },
//   cardSubtitle: {
//     fontFamily: "medium",
//     fontSize: 14,
//     color: "#111827",
//     lineHeight: 20,
//   },
//   checkCircle: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: "#D1D5DB",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   checkCircleSelected: {
//     backgroundColor: "#34A853",
//     borderColor: "#34A853",
//   },
//   emptyCircle: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     backgroundColor: "#E5E7EB",
//   },
//   footer: {
//     paddingVertical: 24,
//   },
//   continueButton: {
//     width: "100%",
//   },
// });



import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, BackHandler, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../components/button";
import { authApi } from "../../features/auth/api/apiClient";

type RoutePath = "/passenger-role" | "/driver-role" | "/corporate";

type Role = {
  id: "passenger" | "driver" | "corporate";
  title: string;
  subtitle: string;
  image: any;
  route: RoutePath;
};

const roles: Role[] = [
  {
    id: "passenger",
    title: "Passenger",
    subtitle: "Book rides and enjoy safe trip",
    image: require("../../../assets/images/passenger.png"),
    route: "/passenger-role",
  },
  {
    id: "driver",
    title: "Driver",
    subtitle: "Earn money by driving",
    image: require("../../../assets/images/bg-car-image.png"),
    route: "/driver-role",
  },
  {
    id: "corporate",
    title: "Corporate",
    subtitle: "Manage company commuting",
    image: require("../../../assets/images/corporate.png"),
    route: "/corporate",
  },
];

export default function ChooseRole() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<Role["id"] | null>(null);
  const [loading, setLoading] = useState(false);

  // Prevent back navigation to auth screen once on this screen
  useEffect(() => {
    const backAction = () => true; // Intercept & disable back press
    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
    return () => backHandler.remove();
  }, []);

  const navigateForward = async (formattedRole: string) => {
    // 1. Update AsyncStorage locally
    const userDataRaw = await AsyncStorage.getItem("userData");
    const currentUser = userDataRaw ? JSON.parse(userDataRaw) : {};
    const updatedUser = {
      ...currentUser,
      role: formattedRole,
    };
    await AsyncStorage.setItem("userData", JSON.stringify(updatedUser));

    // 2. Route using replace instead of push (prevents backing back into role screen)
    if (formattedRole === "DRIVER") {
      router.replace("/driver-role");
    } else if (formattedRole === "CORPORATE") {
      router.replace("/corporate");
    } else {
      router.replace("/passenger-role");
    }
  };

  const handleContinue = async () => {
    if (!selectedRole) return;

    if (selectedRole === "corporate") {
      await navigateForward("CORPORATE");
      return;
    }

    setLoading(true);
    const formattedRole = selectedRole.toUpperCase();

    try {
      const response = await authApi.selectRole({ role: formattedRole });

      if (response && response.success === false) {
        Alert.alert("Role error", response.message || "Could not select role.");
        return;
      }

      await navigateForward(formattedRole);
    } catch (error: any) {
      const status = error.response?.status;
      const message =
        error.response?.data?.message ||
        error.message ||
        "Could not select role. Please try again.";

      // 💡 If status is 409 (Role already selected), ignore error and navigate forward!
      if (status === 409 || message.toLowerCase().includes("already")) {
        await navigateForward(formattedRole);
        return;
      }

      Alert.alert("Role error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topRow}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="keyboard-arrow-left" size={28} color="#111827" />
        </Pressable>
      </View>

      <View style={styles.header}>
        <Text style={styles.title}>Choose your role</Text>
        <Text style={styles.subtitle}>How will you use EcoRide?</Text>
      </View>

      <View style={styles.cards}>
        {roles.map((role) => {
          const isSelected = selectedRole === role.id;
          return (
            <Pressable
              key={role.id}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => setSelectedRole(role.id)}
              android_ripple={{ color: "#E5E7EB" }}
            >
              <Image source={role.image} style={styles.image} />
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{role.title}</Text>
                <Text style={styles.cardSubtitle}>{role.subtitle}</Text>
              </View>
              <View
                style={[
                  styles.checkCircle,
                  isSelected && styles.checkCircleSelected,
                ]}
              >
                {isSelected ? (
                  <MaterialIcons name="check" size={20} color="#FFFFFF" />
                ) : (
                  <View style={styles.emptyCircle} />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <CustomButton
          text={loading ? "Saving role..." : "Continue"}
          onPress={handleContinue}
          style={styles.continueButton}
          disabled={!selectedRole || loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontFamily: "semibold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "medium",
    fontSize: 16,
    color: "#111827",
  },
  cards: {
    flex: 1,
    gap: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#F9FAFB",
  },
  cardSelected: {
    borderColor: "#34A853",
    backgroundColor: "#ECFDF3",
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 16,
    resizeMode: "contain",
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: "bold",
    fontSize: 18,
    color: "#111827",
    marginBottom: 6,
  },
  cardSubtitle: {
    fontFamily: "medium",
    fontSize: 14,
    color: "#111827",
    lineHeight: 20,
  },
  checkCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircleSelected: {
    backgroundColor: "#34A853",
    borderColor: "#34A853",
  },
  emptyCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E5E7EB",
  },
  footer: {
    paddingVertical: 24,
  },
  continueButton: {
    width: "100%",
  },
});