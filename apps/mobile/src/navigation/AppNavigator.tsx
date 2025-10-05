import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "../store/auth";
import HomeScreen from "../screens/HomeScreen";
import MyStudentsScreen from "../screens/MyStudentsScreen";
import ReportsListScreen from "../screens/ReportsListScreen";
import ReportDetailScreen from "../screens/ReportDetailScreen";
import ThreadsScreen from "../screens/ThreadsScreen";
import ChatScreen from "../screens/ChatScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { MaterialIcons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function StudentsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MyStudents"
        component={MyStudentsScreen}
        options={{ title: "Öğrencilerim" }}
      />
      <Stack.Screen
        name="ReportsList"
        component={ReportsListScreen}
        options={{ title: "Raporlar" }}
      />
      <Stack.Screen
        name="ReportDetail"
        component={ReportDetailScreen}
        options={{ title: "Rapor Detayı" }}
      />
    </Stack.Navigator>
  );
}

function ChatStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Threads"
        component={ThreadsScreen}
        options={{ title: "Mesajlar" }}
      />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={{ title: "Sohbet" }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useAuthStore();

  return (
    <Tab.Navigator
      screenOptions={({ route }: any) => ({
        tabBarIcon: ({ focused, color, size }: any) => {
          let iconName: keyof typeof MaterialIcons.glyphMap;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "Students") {
            iconName = "school";
          } else if (route.name === "Chat") {
            iconName = "chat";
          } else if (route.name === "Profile") {
            iconName = "person";
          } else {
            iconName = "help";
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#6200ea",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Ana Sayfa" }}
      />
      {user?.role === "PARENT" && (
        <Tab.Screen
          name="Students"
          component={StudentsStack}
          options={{ title: "Öğrencilerim" }}
        />
      )}
      <Tab.Screen
        name="Chat"
        component={ChatStack}
        options={{ title: "Mesajlar" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Profil" }}
      />
    </Tab.Navigator>
  );
}
