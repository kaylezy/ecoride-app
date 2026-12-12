import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DriverTabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E5E7EB",
          borderTopWidth: 1,
          height: Platform.OS === "ios" ? 90 : 76,
          paddingTop: 12,
          paddingBottom: Platform.OS === "ios" ? 20 : 8,
        },
        tabBarIcon: ({ focused }) => {
          if (route.name === "create") {
            return null;
          }

          let iconName: React.ComponentProps<typeof Ionicons>["name"] =
            "home-outline";
          let label = "Home";

          if (route.name === "index") {
            iconName = focused ? "home" : "home-outline";
            label = "Home";
          } else if (route.name === "ride") {
            iconName = focused ? "car" : "car-outline";
            label = "Ride";
          } else if (route.name === "ride-history") {
            iconName = focused ? "timer" : "timer-outline";
            label = "Ride History";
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
      <Tabs.Screen
        name="create"
        options={{
          title: "Create",
          tabBarButton: (props) => (
            <TouchableOpacity
              accessibilityRole={props.accessibilityRole}
              accessibilityState={props.accessibilityState}
              accessibilityLabel={props.accessibilityLabel}
              testID={props.testID}
              onPress={props.onPress}
              onLongPress={props.onLongPress}
              style={styles.fabWrapper}
            >
              <View style={styles.fab}>
                <Ionicons name="add" size={30} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          ),
        }}
      />
      <Tabs.Screen
        name="ride-history"
        options={{ title: "Ride History" }}
      />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBadge: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: "center",
    justifyContent: "center",
  },
  activeTabBadge: {
    backgroundColor: "#EEF8F1",
  },
  tabText: {
    fontFamily: "bold",
    fontSize: 12,
    marginTop: 2,
  },
  fabWrapper: {
    top: -18,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#34A853",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#34A853",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});
