import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { IconSymbol } from "./ui/icon-symbol";

interface CustomButtonProps {
  title?: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "icon";
  icon?: string;
  style?: ViewStyle;
  children?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function CustomButton({
  title,
  onPress,
  variant = "primary",
  icon,
  iconPosition = "right",
  style,
  children,
}: CustomButtonProps) {
  if (variant === "icon") {
    return (
      <TouchableOpacity style={[styles.iconButton, style]} onPress={onPress}>
        {children
          ? children
          : icon && <IconSymbol name={icon as any} size={24} color="#FFF" />}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "primary" ? styles.primaryButton : styles.secondaryButton,
        style,
      ]}
      onPress={onPress}
    >
      {/* Left Icon (e.g. for Back button) */}
      {variant === "secondary" && icon && iconPosition === "left" && (
        <IconSymbol
          name={icon as any}
          size={16}
          color="#FFF"
          style={{ marginRight: 8 }}
        />
      )}

      <Text
        style={[
          styles.text,
          variant === "primary" ? styles.primaryText : styles.secondaryText,
        ]}
      >
        {title}
      </Text>

      {/* Right Icons */}
      {variant === "primary" && (
        <>
          <IconSymbol
            name="chevron.right"
            size={16}
            color="#000"
            style={{ marginLeft: 4 }}
          />
          <IconSymbol
            name="chevron.right"
            size={16}
            color="#000"
            style={{ marginLeft: -4 }}
          />
        </>
      )}
      {variant === "secondary" && (!icon || iconPosition === "right") && (
        <IconSymbol
          name="chevron.right"
          size={16}
          color="#FFF"
          style={{ marginLeft: 8 }}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
  },
  primaryButton: {
    backgroundColor: "#FFFFFF",
  },
  secondaryButton: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  text: {
    fontSize: 16,
    fontFamily: "Aeonik-Medium",
  },
  primaryText: {
    color: "#000000",
  },
  secondaryText: {
    color: "#FFFFFF",
  },
  iconButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    // Default background, overridden by gradient in usage or here if needed
    backgroundColor: "#1C1C1E",
  },
});
