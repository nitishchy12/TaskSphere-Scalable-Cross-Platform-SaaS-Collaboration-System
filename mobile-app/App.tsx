import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { setAuthToken } from "./src/api/client";
import { useAuthStore } from "./src/context/auth-store";
import { AppNavigator } from "./src/navigation/AppNavigator";

export default function App() {
  const { loading, token, bootstrap } = useAuthStore();

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <AppNavigator />;
}
