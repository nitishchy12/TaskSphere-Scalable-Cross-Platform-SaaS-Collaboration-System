import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TextInput, View } from "react-native";
import { createProject, getProjects } from "../api/project-api";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAuthStore } from "../context/auth-store";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme/colors";
import { Project } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Main">;

export const DashboardScreen = ({ navigation }: Props) => {
  const logout = useAuthStore((state) => state.logout);
  const [projects, setProjects] = useState<Project[]>([]);
  const [title, setTitle] = useState("Mobile Sprint");
  const [description, setDescription] = useState("Cross-platform sprint project");
  const [refreshing, setRefreshing] = useState(false);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  useEffect(() => {
    loadProjects().catch(() => Alert.alert("Error", "Could not load projects"));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Projects</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Project title" />
      <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="Description" />
      <PrimaryButton
        label="Create Project"
        onPress={async () => {
          try {
            await createProject(title, description);
            await loadProjects();
          } catch {
            Alert.alert("Error", "Failed to create project");
          }
        }}
      />
      <View style={{ height: 10 }} />
      <PrimaryButton label="Logout" onPress={() => logout()} />

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true);
              await loadProjects();
              setRefreshing(false);
            }}
          />
        }
        renderItem={({ item }) => (
          <Text
            style={styles.card}
            onPress={() => navigation.navigate("Project", { projectId: item.id, projectTitle: item.title })}
          >
            {item.title}
          </Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 16,
    gap: 10
  },
  heading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "700"
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    color: colors.text,
    fontWeight: "600"
  }
});
