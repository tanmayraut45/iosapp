import { Colors } from "@/constants/theme";
import { StyleSheet, View, ViewStyle } from "react-native";
import { GlassView } from "./GlassView";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  flatBottom?: boolean;
}

export function GlassCard({
  children,
  style,
  intensity = 20,
  flatBottom,
}: GlassCardProps) {
  const borderStyle = flatBottom
    ? { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }
    : {};

  return (
    <View style={[styles.shadowContainer, style, borderStyle]}>
      <View style={[styles.overflowContainer, borderStyle]}>
        <GlassView
          intensity={intensity}
          tint="dark"
          style={StyleSheet.absoluteFill as any}
        />
        <View style={styles.contentContainer}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowContainer: {
    // Shadow needs to be on the outer view which has NO overflow hidden
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    backgroundColor: "transparent", // Important for shadow
    borderRadius: 30, // Match border radius for shadow shape
  },
  overflowContainer: {
    borderRadius: 30, // Match border radius
    overflow: "hidden", // Clip the blur and content
    borderWidth: 1,
    borderColor: Colors.dark.glass.border,
    backgroundColor: Colors.dark.glass.background, // Background opacity
  },
  contentContainer: {
    padding: 24,
  },
});
