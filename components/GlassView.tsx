import { BlurView, BlurViewProps } from "expo-blur";
import { Platform, StyleProp, StyleSheet, ViewStyle } from "react-native";

interface GlassViewProps extends BlurViewProps {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export function GlassView({
  style,
  intensity = 50,
  tint = "light",
  children,
  ...props
}: GlassViewProps) {
  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      style={[styles.glass, style]}
      {...props}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  glass: {
    overflow: "hidden",
    borderRadius: 20,
    ...Platform.select({
      android: {
        backgroundColor: "rgba(255, 255, 255, 0.8)", // Fallback for Android
      },
    }),
  },
});
