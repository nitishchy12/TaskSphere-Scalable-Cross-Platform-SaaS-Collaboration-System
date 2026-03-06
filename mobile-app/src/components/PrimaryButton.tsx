import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  label: string;
  onPress: () => void;
};

export const PrimaryButton = ({ label, onPress }: Props) => (
  <Pressable style={styles.button} onPress={onPress}>
    <Text style={styles.label}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center"
  },
  label: {
    color: "#FFF",
    fontWeight: "700"
  }
});
