import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false, // Disables default label so we render custom icon + text together
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E5E7EB",
          borderTopWidth: 1,
          height: Platform.OS === "ios" ? 90 : 76,
          paddingTop: 20,
          paddingBottom: Platform.OS === "ios" ? 20 : 6,
        },
        tabBarIcon: ({ focused }) => {
          let iconName: React.ComponentProps<typeof Ionicons>["name"] =
            "home-outline";
          let label = "Home";

          if (route.name === "index") {
            iconName = focused ? "home" : "home-outline";
            label = "Home";
          } else if (route.name === "ride") {
            iconName = focused ? "car" : "car-outline";
            label = "Ride";
          } else if (route.name === "profile") {
            iconName = focused ? "person" : "person-outline";
            label = "Profile";
          }

          const activeColor = "#34A853";
          const inactiveColor = "#8E8E93";

          return (
            <View style={[styles.tabBadge, focused && styles.activeTabBadge]}>
              <Ionicons
                name={iconName}
                size={22}
                color={focused ? activeColor : inactiveColor}
              />
              <Text
                style={[
                  styles.tabText,
                  { color: focused ? activeColor : inactiveColor },
                ]}
              >
                {label}
              </Text>
            </View>
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="ride" options={{ title: "Ride" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBadge: {
    width: 62,
    height: 62,
    borderRadius: 31, // Perfect circular shape
    alignItems: "center",
    justifyContent: "center",
  },
  activeTabBadge: {
    backgroundColor: "#EEF8F1", // Soft light green circle matching your image
  },
  tabText: {
    fontFamily: "bold",
    fontSize: 12,

    marginTop: 2,
  },
});
