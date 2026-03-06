import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAuthStore } from "../context/auth-store";
import { colors } from "../theme/colors";

export const LoginScreen = () => {
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const [name, setName] = useState("Demo Admin");
  const [email, setEmail] = useState("admin@tasksphere.dev");
  const [password, setPassword] = useState("password123");

  const handleLogin = async () => {
    try {
      await login(email, password);
    } catch {
      Alert.alert("Login failed", "Create an account first from Sign Up.");
    }
  };

  const handleRegister = async () => {
    try {
      await register(name, email, password);
    } catch {
      Alert.alert("Signup failed", "Please try with a different email.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Build faster with TaskSphere</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" autoCapitalize="none" />
      <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
      <PrimaryButton label="Login" onPress={handleLogin} />
      <View style={{ height: 10 }} />
      <PrimaryButton label="Sign Up" onPress={handleRegister} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: colors.bg,
    gap: 12
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12
  }
});
