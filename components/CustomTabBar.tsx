import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: "index", label: "Home", icon: "home", activeIcon: "home" },
    {
      name: "train",
      label: "Train",
      icon: "flash-outline",
      activeIcon: "flash",
    },
    {
      name: "team",
      label: "Team",
      icon: "people-outline",
      activeIcon: "people",
    },
    {
      name: "feed",
      label: "Feed",
      icon: "play-circle-outline",
      activeIcon: "play-circle",
    },
    {
      name: "profile",
      label: "Profile",
      icon: "person-outline",
      activeIcon: "person",
    },
  ];

  const handlePress = (tabName: string) => {
    if (tabName === "index") {
      router.push("/(tabs)");
    } else {
      router.push(`/(tabs)/${tabName}`);
    }
  };

  const isActive = (tabName: string) => {
    if (tabName === "index") return pathname === "/" || pathname === "/index";
    return pathname.includes(tabName);
  };

  return (
    <View
      style={[styles.bottomNavContainer, { paddingBottom: insets.bottom + 10 }]}
    >
      {/* Background Blur/Gradient Simulation */}
      <LinearGradient
        colors={["rgba(28, 28, 30, 0.95)", "rgba(0, 0, 0, 1)"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Nav Items */}
      <View style={styles.navItemsRow}>
        {tabs.map((tab) => {
          const active = isActive(tab.name);
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.navItem}
              onPress={() => handlePress(tab.name)}
            >
              {/* Gradient/Glow Effect for Active Tab - Dome Shape */}
              {active && (
                <>
                  {/* Main dome glow */}
                  <LinearGradient
                    colors={[
                      "rgba(254, 145, 49, 0.12)",
                      "rgba(254, 145, 49, 0.06)",
                      "rgba(254, 145, 49, 0.02)",
                      "transparent",
                    ]}
                    style={styles.glowEffect}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                  />
                  {/* Secondary blur layer for seamless blending */}
                  <LinearGradient
                    colors={[
                      "rgba(254, 145, 49, 0.08)",
                      "rgba(254, 145, 49, 0.03)",
                      "transparent",
                    ]}
                    style={styles.glowEffectOuter}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                  />
                </>
              )}

              {tab.name === "profile" ? (
                // Special case for profile if we want to keep the placeholder style or use icon
                // For now using icon as per other tabs for consistency, or we can use the placeholder circle from original design
                active ? (
                  <Ionicons name="person" size={24} color="#FFF" />
                ) : (
                  <View style={styles.profileIconPlaceholder} />
                )
              ) : (
                <Ionicons
                  name={active ? (tab.activeIcon as any) : (tab.icon as any)}
                  size={24}
                  color={active ? "#FFF" : "#8E8E93"}
                />
              )}
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNavContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 16,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden",
  },
  navItemsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
  },
  navLabel: {
    fontFamily: "Aeonik-Medium",
    fontSize: 11,
    color: "#8E8E93",
    marginTop: 6,
  },
  navLabelActive: {
    color: "#FFF",
  },
  profileIconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#8E8E93",
  },
  glowEffect: {
    position: "absolute",
    top: -35,
    width: 110,
    height: 70,
    alignSelf: "center",
    borderBottomLeftRadius: 55,
    borderBottomRightRadius: 55,
    shadowColor: "#FE9131",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
  },
  glowEffectOuter: {
    position: "absolute",
    top: -40,
    width: 130,
    height: 80,
    alignSelf: "center",
    borderBottomLeftRadius: 65,
    borderBottomRightRadius: 65,
    shadowColor: "#FE9131",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 50,
  },
});
