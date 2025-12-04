import { CustomButton } from "@/components/CustomButton";
import { GlassCard } from "@/components/GlassCard";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

const { width, height } = Dimensions.get("window");

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState<"welcome" | "sleep">("welcome");
  const [sleepGoal, setSleepGoal] = useState(8.5);

  const handleAdjust = (amount: number) => {
    setSleepGoal((prev) => Math.max(4, Math.min(12, prev + amount)));
  };

  const handleConfirm = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Modal Overlay */}
      <View
        style={[
          styles.overlay,
          step === "sleep" ? styles.overlayBottom : styles.overlayCenter,
        ]}
      >
        {step === "welcome" ? (
          <View style={styles.popupWrapper}>
            <GlassCard style={styles.modalCenter}>
              <Text style={styles.titleRegular}>
                Introducing All New Performance Rings!
              </Text>
              <Text style={styles.subtitleMedium}>
                Track all your progress in one place.
              </Text>

              <CustomButton
                title="Set Personalized Goals"
                variant="primary"
                onPress={() => setStep("sleep")}
                style={styles.buttonSpacing}
              />
              <CustomButton
                title="I'll Do it Later"
                variant="secondary"
                onPress={() => router.back()}
                style={{ width: "100%" }}
              />
            </GlassCard>

            {/* Icon and Glow moved OUTSIDE GlassCard to avoid clipping */}
            <LinearGradient
              colors={["rgba(255,255,255,0.15)", "transparent"]}
              style={styles.iconGlow}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
            <View style={styles.iconContainerOverlapping}>
              <Image
                source={require("../assets/images/home_page_ring.png")}
                style={styles.ringImage}
                resizeMode="contain"
              />
            </View>
          </View>
        ) : (
          <GlassCard style={styles.modalBottom} intensity={40} flatBottom>
            <View style={styles.handleBar} />

            <View style={styles.iconContainerSimple}>
              <Image
                source={require("../assets/images/2nd-popup-image.png")}
                style={styles.sleepIconImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.titleRegularLarge}>
              Set your Daily{"\n"}Recovery/Sleep Goal.
            </Text>
            <Text style={styles.subtitleMediumSmall}>
              Decide daily hours for rest and recovery.{"\n"}It strengthens your
              game.
            </Text>

            <View style={styles.valueContainer}>
              <CustomButton
                variant="icon"
                onPress={() => handleAdjust(-0.5)}
                style={styles.iconButtonOverride}
              >
                <LinearGradient
                  colors={["#FF453A", "#FF9F0A"]}
                  style={styles.glowButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <IconSymbol name="minus" size={24} color="#FFF" />
                </LinearGradient>
              </CustomButton>

              <View style={styles.valueWrapper}>
                <Text style={styles.valueText}>{sleepGoal.toFixed(1)}</Text>
                <Text style={styles.unitText}>HOURS PER DAY</Text>
              </View>

              <CustomButton
                variant="icon"
                onPress={() => handleAdjust(0.5)}
                style={styles.iconButtonOverride}
              >
                <LinearGradient
                  colors={["#FF453A", "#FF9F0A"]}
                  style={styles.glowButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <IconSymbol name="plus" size={24} color="#FFF" />
                </LinearGradient>
              </CustomButton>
            </View>

            <View style={styles.footerButtons}>
              <CustomButton
                title="Back"
                variant="secondary"
                onPress={() => setStep("welcome")}
                icon="chevron.left"
                iconPosition="left"
                style={{ flex: 1, marginRight: 8, borderRadius: 30 }}
              />
              <CustomButton
                title="Confirm & Proceed"
                variant="secondary"
                onPress={handleConfirm}
                style={{ flex: 2, marginLeft: 8, borderRadius: 30 }}
              />
            </View>
          </GlassCard>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent", // Ensure transparency
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.85)", // Darker overlay as requested ("blackish background with popup")
    // The user said "showing blackish background with popup that popup will be only flot and behind that there will be home screen"
    // This implies the overlay should be semi-transparent black to dim the home screen.
  },
  overlayCenter: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  overlayBottom: {
    justifyContent: "flex-end",
  },
  popupWrapper: {
    width: "100%",
    alignItems: "center",
    position: "relative", // For absolute positioning of children
  },
  modalCenter: {
    width: "100%",
    alignItems: "center",
    paddingTop: 50, // Increased top padding to account for icon space visually
    paddingBottom: 30,
    paddingHorizontal: 20,
    // overflow: "visible", // REMOVED: GlassCard now handles clipping internally
  },
  modalBottom: {
    width: "100%",
    alignItems: "center",
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 50,
    paddingTop: 20,
    minHeight: 500, // Taller for Sleep Goal popup as per design
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 2,
    marginBottom: 30,
    marginTop: -10,
    alignSelf: "center", // Fix left alignment
  },
  iconGlow: {
    position: "absolute",
    top: 500000,
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.6,
    zIndex: 10, // Ensure on top
  },
  iconContainerOverlapping: {
    position: "absolute",
    top: 2, // Adjusted overlap
    width: 85, // Slightly smaller to match compact design
    height: 90,
    borderRadius: 24,
    backgroundColor: "#1C1C1E",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    overflow: "hidden",
    zIndex: 100, // Ensure on top of glow
  },
  ringImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    top: 2,
    left: 5,
  },
  iconContainerSimple: {
    marginBottom: -70,
    width: 140,
    height: 140,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center", // Fix left alignment
  },
  sleepIconImage: {
    width: "120%",
    height: "120%",
  },
  titleRegular: {
    fontFamily: "Aeonik-Regular",
    fontSize: 26, // Slightly smaller for compact look
    color: Colors.dark.text,
    textAlign: "center",
    marginBottom: 10,
    lineHeight: 32,
    marginTop: 30, // Space for the overlapping icon
  },
  titleRegularLarge: {
    fontFamily: "Aeonik-Regular",
    fontSize: 32,
    color: "#FFFFFF", // Glowing white
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 38,
    textShadowColor: "rgba(255, 255, 255, 0.25)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subtitleMedium: {
    fontFamily: "Aeonik-Medium",
    fontSize: 15,
    color: Colors.dark.textSecondary,
    textAlign: "center",
    marginBottom: 24,
  },
  subtitleMediumSmall: {
    fontFamily: "Aeonik-Medium",
    fontSize: 14,
    color: "#FFFFFF", // Brighter white
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
    lineHeight: 20,
    opacity: 0.7, // Slightly softer than title but still white
  },
  buttonSpacing: {
    marginBottom: 12,
    width: "100%",
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 60,
    paddingHorizontal: 30,
  },
  valueWrapper: {
    alignItems: "center",
  },
  valueText: {
    fontFamily: "Aeonik-Medium",
    fontSize: 74,
    color: "#FFFFFF", // Glowing white for value too
    letterSpacing: -1,
    textShadowColor: "rgba(255, 255, 255, 0.25)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  unitText: {
    fontFamily: "Aeonik-Medium",
    fontSize: 15,
    color: "#FFFFFF",
    letterSpacing: 1,
    marginTop: 4,
    opacity: 0.8,
  },
  footerButtons: {
    flexDirection: "row",
    width: "100%",
    paddingHorizontal: 10,
  },
  iconButtonOverride: {
    width: 48, // 20% smaller (was 60)
    height: 48,
    borderRadius: 24,
    borderWidth: 0, // Remove outer circle
    backgroundColor: "transparent",
  },
  glowButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    // Add Glow Effect
    shadowColor: "#FF453A",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
});
