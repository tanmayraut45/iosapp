import CustomTabBar from "@/components/CustomTabBar";
import { GradientBackground } from "@/components/GradientBackground";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface ScreenPlaceholderProps {
  title: string;
}

export default function ScreenPlaceholder({ title }: ScreenPlaceholderProps) {
  return (
    <GradientBackground style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <CustomTabBar />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "Aeonik-Bold",
    fontSize: 40,
    color: "rgba(255, 255, 255, 0.1)", // Subtle, stylish look
    textTransform: "uppercase",
    letterSpacing: 4,
    textShadowColor: "rgba(255, 255, 255, 0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
});
