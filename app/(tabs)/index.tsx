import CustomTabBar from "@/components/CustomTabBar";
import { GradientBackground } from "@/components/GradientBackground";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  // const navigation = useNavigation(); // Removed unused
  const insets = useSafeAreaInsets();

  useEffect(() => {
    // Auto-redirect to onboarding for "sudden" popup effect
    const timer = setTimeout(() => {
      router.push("/onboarding");
    }, 100); // Slight delay to ensure navigation is ready
    return () => clearTimeout(timer);
  }, []);

  return (
    <GradientBackground style={styles.container}>
      {/* Main Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 140 + insets.bottom }, // Add padding for bottom nav + AI button
        ]}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="always"
      >
        {/* HEADER SECTION */}
        <View style={[styles.header, { marginTop: 60 }]}>
          <View>
            <Text style={styles.welcomeText}>Welcome Jordan</Text>
            <Text style={styles.dateText}>Tuesday, September 9</Text>
          </View>
          <View style={styles.headerIcons}>
            <View style={styles.iconButton}>
              <Ionicons name="calendar-outline" size={24} color="#FFF" />
            </View>
            <View style={styles.iconButton}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={24}
                color="#FFF"
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>2</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ACTIVITY CARD */}
        <View style={styles.activityCard}>
          {/* Left Side: Ring Chart */}
          <View style={styles.ringContainer}>
            <Image
              source={require("../../assets/images/home_page_ring.png")}
              style={styles.ringImage}
              contentFit="contain"
            />
          </View>

          {/* Right Side: Stats & Buttons */}
          <View style={styles.statsContainer}>
            {/* Stats Rows */}
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Move</Text>
              <Text style={[styles.statValue, { color: "#FF453A" }]}>68%</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Train</Text>
              <Text style={[styles.statValue, { color: "#FFD60A" }]}>65%</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Recover</Text>
              <Text style={[styles.statValue, { color: "#BF5AF2" }]}>32%</Text>
            </View>

            {/* Buttons Row */}
            <View style={styles.cardButtonsRow}>
              <TouchableOpacity style={styles.viewMoreButton}>
                <Text style={styles.viewMoreText}>View More</Text>
                <Ionicons name="chevron-forward" size={14} color="#FFF" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.moreOptionsButton}>
                <Ionicons name="ellipsis-horizontal" size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* SUGGESTED FOR YOU SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Suggested for you</Text>
        </View>

        {/* Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScrollView}
          contentContainerStyle={styles.filterContainer}
        >
          <TouchableOpacity>
            <LinearGradient
              colors={["#FF453A", "#FF9F0A"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.filterPillActive}
            >
              <Text style={styles.filterTextActive}>All</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterPillInactive}>
            <Text style={styles.filterTextInactive}>Move</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterPillInactive}>
            <Text style={styles.filterTextInactive}>Train</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterPillInactive}>
            <Text style={styles.filterTextInactive}>Recover</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Horizontal Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.cardsScrollView}
          contentContainerStyle={styles.cardsContainer}
        >
          {/* Card 1 */}
          <View style={styles.card}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop",
              }} // Basketball placeholder
              style={styles.cardImage}
              contentFit="cover"
              transition={1000}
            />
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.9)"]}
              style={styles.cardGradient}
            />
            <View style={styles.cardContent}>
              <View style={styles.tagsRow}>
                <View
                  style={[
                    styles.tag,
                    { backgroundColor: "rgba(255, 69, 58, 0.2)" },
                  ]}
                >
                  <Text style={[styles.tagText, { color: "#FF453A" }]}>
                    Move
                  </Text>
                </View>
                <View
                  style={[
                    styles.tag,
                    { backgroundColor: "rgba(255, 214, 10, 0.2)" },
                  ]}
                >
                  <Text style={[styles.tagText, { color: "#FFD60A" }]}>
                    Train
                  </Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>Weak Hand Finishing Drill</Text>
              <Text style={styles.cardDuration}>25 min</Text>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.card}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
              }} // Stretching placeholder
              style={styles.cardImage}
              contentFit="cover"
              transition={1000}
            />
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.9)"]}
              style={styles.cardGradient}
            />
            <View style={styles.cardContent}>
              <View style={styles.tagsRow}>
                <View
                  style={[
                    styles.tag,
                    { backgroundColor: "rgba(191, 90, 242, 0.2)" },
                  ]}
                >
                  <Text style={[styles.tagText, { color: "#BF5AF2" }]}>
                    Recover
                  </Text>
                </View>
              </View>
              <Text style={styles.cardTitle}>
                10 minute Post-workout Stretching
              </Text>
              <Text style={styles.cardDuration}>10 min</Text>
            </View>
          </View>

          {/* Card 3: Discover All */}
          <View style={styles.card}>
            <LinearGradient
              colors={["#1C1C1E", "#000"]}
              style={[StyleSheet.absoluteFill, { borderRadius: 20 }]}
            />
            <View style={styles.cardContentCentered}>
              <View style={styles.sessionTag}>
                <Text style={styles.sessionTagText}>125+ Sessions</Text>
              </View>
              <Text style={styles.discoverTitle}>Discover All Activities</Text>
              <TouchableOpacity style={styles.viewAllButton}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* BOTTOM CARDS SECTION */}
        <View style={styles.bottomCardsContainer}>
          {/* Custom Workout Card */}
          <View style={styles.bottomCard}>
            <LinearGradient
              colors={["rgba(255, 69, 58, 0.15)", "rgba(255, 159, 10, 0.05)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.bottomCardContent}>
              <Text style={styles.bottomCardTitle}>Start a Custom Workout</Text>
              <TouchableOpacity>
                <LinearGradient
                  colors={["#FF453A", "#FF9F0A"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.startNowButton}
                >
                  <Text style={styles.startNowText}>Start Now &gt;&gt;</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* BSA Test Card */}
          <View style={styles.bottomCard}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=2066&auto=format&fit=crop",
              }} // Basketball player placeholder
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              transition={1000}
            />
            <LinearGradient
              colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.8)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.bottomCardContent}>
              <Text style={styles.bottomCardTitle}>Take the BSA Test</Text>
              <TouchableOpacity style={styles.testNowButton}>
                <Ionicons
                  name="basketball-outline"
                  size={16}
                  color="#000"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.testNowText}>Test Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FLOATING AI BUTTON */}
      <TouchableOpacity
        style={[styles.aiButtonContainer, { bottom: 90 + insets.bottom }]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={["#A855F7", "#FF453A", "#FF9F0A"]} // Purple -> Red -> Orange
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.aiButtonGradient}
        >
          <Ionicons
            name="flask"
            size={20}
            color="#FFF"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.aiButtonText}>Ask Ballogy AI</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* CUSTOM BOTTOM NAVIGATION */}
      <CustomTabBar />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  // HEADER STYLES
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 30,
  },
  welcomeText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 28,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  dateText: {
    fontFamily: "Aeonik-Regular",
    fontSize: 15,
    color: "#8E8E93",
  },
  headerIcons: {
    flexDirection: "row",
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#1C1C1E",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF453A",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  badgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "bold",
  },

  // ACTIVITY CARD STYLES
  activityCard: {
    backgroundColor: "#1C1C1E",
    borderRadius: 30,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    marginBottom: 30,
  },
  ringContainer: {
    width: 139,
    height: 139,
    marginRight: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  ringImage: {
    width: "100%",
    height: "100%",
  },
  statsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statLabel: {
    fontFamily: "Aeonik-Medium",
    fontSize: 16,
    color: "#FFFFFF",
  },
  statValue: {
    fontFamily: "Aeonik-Bold",
    fontSize: 16,
  },
  cardButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 10,
  },
  viewMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2C2C2E",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    flex: 1,
    justifyContent: "center",
  },
  viewMoreText: {
    fontFamily: "Aeonik-Medium",
    fontSize: 13,
    color: "#FFFFFF",
    marginRight: 4,
  },
  moreOptionsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2C2C2E",
    alignItems: "center",
    justifyContent: "center",
  },

  // SUGGESTED SECTION STYLES
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: "Aeonik-Bold",
    fontSize: 20,
    color: "#FFFFFF",
  },
  filterScrollView: {
    marginBottom: 24,
  },
  filterContainer: {
    gap: 10,
  },
  filterPillActive: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  filterTextActive: {
    fontFamily: "Aeonik-Bold",
    fontSize: 14,
    color: "#FFFFFF",
  },
  filterPillInactive: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#1C1C1E",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  filterTextInactive: {
    fontFamily: "Aeonik-Medium",
    fontSize: 14,
    color: "#8E8E93",
  },
  cardsScrollView: {
    marginBottom: 30,
    marginHorizontal: -20, // Full width scroll
  },
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  card: {
    width: width * 0.45,
    height: 220,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#1C1C1E",
    justifyContent: "flex-end",
  },
  cardImage: {
    ...StyleSheet.absoluteFillObject,
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  cardContent: {
    padding: 12,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 8,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  tagText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 10,
  },
  cardTitle: {
    fontFamily: "Aeonik-Bold",
    fontSize: 14,
    color: "#FFFFFF",
    marginBottom: 4,
    lineHeight: 18,
  },
  cardDuration: {
    fontFamily: "Aeonik-Regular",
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
  },
  cardContentCentered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  sessionTag: {
    backgroundColor: "rgba(255, 69, 58, 0.2)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  sessionTagText: {
    color: "#FF453A",
    fontFamily: "Aeonik-Bold",
    fontSize: 12,
  },
  discoverTitle: {
    fontFamily: "Aeonik-Bold",
    fontSize: 20,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 20,
  },
  viewAllButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  viewAllText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 14,
    color: "#FFFFFF",
  },

  // BOTTOM CARDS STYLES
  bottomCardsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  bottomCard: {
    flex: 1,
    height: 160,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#1C1C1E",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  bottomCardContent: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
  },
  bottomCardTitle: {
    fontFamily: "Aeonik-Bold",
    fontSize: 18,
    color: "#FFFFFF",
    lineHeight: 22,
    marginTop: 8,
  },
  startNowButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  startNowText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 13,
    color: "#FFFFFF",
  },
  testNowButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  testNowText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 13,
    color: "#000000",
  },

  // FLOATING AI BUTTON
  aiButtonContainer: {
    position: "absolute",
    right: 20,
    borderRadius: 30,
    shadowColor: "#A855F7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  aiButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  aiButtonText: {
    fontFamily: "Aeonik-Bold",
    fontSize: 16,
    color: "#FFFFFF",
  },

  // CUSTOM BOTTOM NAVIGATION
  bottomNavContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 16,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden", // For the background blur/gradient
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
  profileIconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#8E8E93",
  },
});
