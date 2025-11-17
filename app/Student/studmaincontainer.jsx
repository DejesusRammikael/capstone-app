import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";

// Screens
import Homescreen from "./screens/Homescreen";
import Profile from "./screens/profilescreen";
import Scanqr from "./screens/Scanqrscreen";

// Screen names
const homeName = "Home";
const profileName = "Profile";
const scanqrName = "Scan QR";

const Tab = createBottomTabNavigator();

export default function StudMainContainer() {
  return (
    <Tab.Navigator
      initialRouteName={homeName}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let rn = route.name;

          if (rn === homeName) {
            iconName = focused ? "home" : "home-outline";
          } else if (rn === profileName) {
            iconName = focused ? "person" : "person-outline";
          } else if (rn === scanqrName) {
            iconName = focused ? "scan" : "scan-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
        tabBarLabelStyle: { paddingBottom: 10, fontSize: 10 },
        tabBarStyle: { padding: 10, height: 70 },
      })}
    >
      <Tab.Screen name={homeName} component={Homescreen} />
      <Tab.Screen name={scanqrName} component={Scanqr} />
      <Tab.Screen name={profileName} component={Profile} />
    </Tab.Navigator>
  );
}
