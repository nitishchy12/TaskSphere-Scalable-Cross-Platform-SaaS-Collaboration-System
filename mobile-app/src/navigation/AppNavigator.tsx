import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "../context/auth-store";
import { DashboardScreen } from "../screens/DashboardScreen";
import { LoginScreen } from "../screens/LoginScreen";
import { ProjectScreen } from "../screens/ProjectScreen";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const token = useAuthStore((state) => state.token);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!token ? (
          <Stack.Screen name="Auth" component={LoginScreen} options={{ title: "TaskSphere Login" }} />
        ) : (
          <>
            <Stack.Screen name="Main" component={DashboardScreen} options={{ title: "Dashboard" }} />
            <Stack.Screen name="Project" component={ProjectScreen} options={({ route }) => ({ title: route.params.projectTitle })} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
