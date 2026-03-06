import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { createTask, getAnalytics, getTasks, updateTaskStatus } from "../api/project-api";
import { socket } from "../api/socket";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAuthStore } from "../context/auth-store";
import { RootStackParamList } from "../navigation/types";
import { colors } from "../theme/colors";
import { Task } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Project">;

type CommentMessage = {
  id: string;
  text: string;
  user: { name: string };
};

export const ProjectScreen = ({ route }: Props) => {
  const user = useAuthStore((state) => state.user);
  const { projectId } = route.params;
  const [tasks, setTasks] = useState<Task[]>([]);
  const [analytics, setAnalytics] = useState<{ completionRate: number } | null>(null);
  const [taskTitle, setTaskTitle] = useState("Build Analytics API");
  const [taskDesc, setTaskDesc] = useState("Create endpoint and mobile cards");
  const [comments, setComments] = useState<CommentMessage[]>([]);
  const [commentText, setCommentText] = useState("Working on this now");

  const loadProjectData = async () => {
    const [taskData, analyticsData] = await Promise.all([getTasks(projectId), getAnalytics(projectId)]);
    setTasks(taskData);
    setAnalytics(analyticsData);
  };

  useEffect(() => {
    loadProjectData().catch(() => Alert.alert("Error", "Could not load project data"));
    socket.connect();
    socket.emit("project:join", projectId);
    socket.on("comment:new", (message: CommentMessage) => {
      setComments((prev) => [message, ...prev]);
    });

    return () => {
      socket.off("comment:new");
      socket.disconnect();
    };
  }, [projectId]);

  const doneCount = useMemo(() => tasks.filter((task) => task.status === "DONE").length, [tasks]);

  return (
    <View style={styles.container}>
      <Text style={styles.metric}>Completion: {analytics?.completionRate ?? 0}%</Text>
      <Text style={styles.metric}>Done Tasks: {doneCount}</Text>

      <TextInput style={styles.input} value={taskTitle} onChangeText={setTaskTitle} placeholder="Task title" />
      <TextInput style={styles.input} value={taskDesc} onChangeText={setTaskDesc} placeholder="Task description" />
      <PrimaryButton
        label="Create Task"
        onPress={async () => {
          try {
            await createTask({ projectId, title: taskTitle, description: taskDesc, priority: "HIGH" });
            await loadProjectData();
          } catch {
            Alert.alert("Error", "Failed to create task");
          }
        }}
      />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text
            style={styles.task}
            onPress={async () => {
              const nextStatus = item.status === "DONE" ? "IN_PROGRESS" : "DONE";
              await updateTaskStatus(item.id, nextStatus);
              await loadProjectData();
            }}
          >
            [{item.status}] {item.title}
          </Text>
        )}
      />

      <TextInput style={styles.input} value={commentText} onChangeText={setCommentText} placeholder="Comment" />
      <PrimaryButton
        label="Send Comment"
        onPress={() => {
          if (!user) {
            return;
          }
          socket.emit("comment:create", { projectId, userId: user.id, text: commentText }, () => {
            setCommentText("");
          });
        }}
      />

      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.comment}>{item.user.name}: {item.text}</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 14,
    gap: 8
  },
  metric: {
    color: colors.text,
    fontWeight: "700"
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12
  },
  task: {
    padding: 12,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 8,
    color: colors.text
  },
  comment: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 13
  }
});
