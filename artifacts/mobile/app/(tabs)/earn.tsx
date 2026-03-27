import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

const CHECK_IN_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CHECK_IN_REWARDS = [2, 3, 4, 5, 6, 8, 10];

function ScratchCardItem({
  card,
  onScratch,
}: {
  card: { id: string; amount: number; scratched: boolean };
  onScratch: (id: string) => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handleScratch = () => {
    if (card.scratched) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, friction: 6 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6 }),
    ]).start();
    onScratch(card.id);
  };

  return (
    <Animated.View style={[styles.scratchCard, { transform: [{ scale }] }]}>
      <LinearGradient
        colors={card.scratched ? ["#0C1A3B", "#0F2050"] : ["#1B5EED", "#082478"]}
        style={styles.scratchGrad}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {card.scratched ? (
          <View style={styles.scratchedContent}>
            <Feather name="check-circle" size={28} color={Colors.success} />
            <Text style={styles.scratchedAmount}>₹{card.amount}</Text>
            <Text style={styles.scratchedLabel}>Added to wallet</Text>
          </View>
        ) : (
          <Pressable style={styles.scratchUnscratched} onPress={handleScratch}>
            <View style={styles.scratchPattern}>
              {Array.from({ length: 12 }).map((_, i) => (
                <View key={i} style={styles.scratchDot} />
              ))}
            </View>
            <Text style={styles.scratchInstructions}>Tap to Scratch!</Text>
            <Text style={styles.scratchHint}>Win up to ₹50</Text>
          </Pressable>
        )}
      </LinearGradient>
    </Animated.View>
  );
}

export default function EarnScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 70;

  const { user, scratchCards, doCheckIn, totalCashback, scratchCard } = useApp();
  const [checkInLoading, setCheckInLoading] = useState(false);

  const today = new Date().toDateString();
  const alreadyCheckedIn = user?.lastCheckIn === today;
  const streak = user?.checkInStreak ?? 0;

  const handleCheckIn = async () => {
    if (alreadyCheckedIn) return;
    setCheckInLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const reward = await doCheckIn();
    setCheckInLoading(false);
    if (reward > 0) {
      Alert.alert(
        "Check-In Success!",
        `You earned ₹${reward} cashback! Day ${streak + 1} streak.`,
        [{ text: "Awesome!" }]
      );
    }
  };

  const handleScratch = useCallback(
    async (id: string) => {
      const amt = await scratchCard(id);
      if (amt > 0) {
        setTimeout(() => {
          Alert.alert("You Won!", `₹${amt} has been added to your wallet!`, [
            { text: "Great!" },
          ]);
        }, 400);
      }
    },
    [scratchCard]
  );

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Earn Rewards</Text>
            <Text style={styles.headerSub}>Total cashback: ₹{totalCashback}</Text>
          </View>
          <View style={styles.streakBadge}>
            <Feather name="zap" size={14} color={Colors.warning} />
            <Text style={styles.streakText}>{streak} Day Streak</Text>
          </View>
        </View>

        {/* Daily Check-In */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Check-In</Text>
          <View style={styles.checkInCard}>
            <LinearGradient
              colors={["#0C1A3B", "#1B5EED22"]}
              style={styles.checkInGrad}
            >
              <View style={styles.checkInDays}>
                {CHECK_IN_DAYS.map((day, i) => {
                  const isCompleted = i < (streak % 7);
                  const isToday = i === (streak % 7) && !alreadyCheckedIn;
                  return (
                    <View
                      key={day}
                      style={[
                        styles.dayBox,
                        isCompleted && styles.dayBoxCompleted,
                        isToday && styles.dayBoxToday,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          (isCompleted || isToday) && { color: "#fff" },
                        ]}
                      >
                        {day}
                      </Text>
                      <Text
                        style={[
                          styles.dayReward,
                          isCompleted && { color: Colors.successLight },
                          isToday && { color: Colors.warning },
                        ]}
                      >
                        ₹{CHECK_IN_REWARDS[i]}
                      </Text>
                      {isCompleted && (
                        <Feather name="check" size={10} color={Colors.success} />
                      )}
                    </View>
                  );
                })}
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.checkInBtn,
                  alreadyCheckedIn && styles.checkInBtnDone,
                  { opacity: pressed && !alreadyCheckedIn ? 0.85 : 1 },
                ]}
                onPress={handleCheckIn}
                disabled={alreadyCheckedIn || checkInLoading}
              >
                {alreadyCheckedIn ? (
                  <View style={styles.checkInBtnInner}>
                    <Feather name="check-circle" size={18} color={Colors.success} />
                    <Text style={[styles.checkInBtnText, { color: Colors.success }]}>
                      Checked In Today
                    </Text>
                  </View>
                ) : (
                  <LinearGradient
                    colors={["#F59E0B", "#D97706"]}
                    style={styles.checkInBtnInner}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Feather name="sun" size={18} color="#fff" />
                    <Text style={[styles.checkInBtnText, { color: "#fff" }]}>
                      Check In for ₹{CHECK_IN_REWARDS[streak % 7]}
                    </Text>
                  </LinearGradient>
                )}
              </Pressable>
            </LinearGradient>
          </View>
        </View>

        {/* Scratch Cards */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Scratch Cards</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {scratchCards.filter((c) => !c.scratched).length} available
              </Text>
            </View>
          </View>

          {scratchCards.length === 0 ? (
            <View style={styles.emptyCard}>
              <Feather name="gift" size={40} color={Colors.textFaint} />
              <Text style={styles.emptyTitle}>No Scratch Cards</Text>
              <Text style={styles.emptyText}>
                Do a recharge to earn scratch cards!
              </Text>
            </View>
          ) : (
            <View style={styles.scratchGrid}>
              {scratchCards.map((card) => (
                <ScratchCardItem
                  key={card.id}
                  card={card}
                  onScratch={handleScratch}
                />
              ))}
            </View>
          )}
        </View>

        {/* Referral Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Refer & Earn</Text>
          <View style={styles.referCard}>
            <LinearGradient
              colors={["#7C3AED22", "#1B5EED22"]}
              style={styles.referGrad}
            >
              <View style={styles.referTop}>
                <View style={styles.referIcon}>
                  <Feather name="users" size={24} color="#7C3AED" />
                </View>
                <View style={styles.referInfo}>
                  <Text style={styles.referTitle}>Invite Friends</Text>
                  <Text style={styles.referSub}>
                    Earn ₹10 for each friend who recharges
                  </Text>
                </View>
              </View>

              <View style={styles.codeRow}>
                <View style={styles.codeBox}>
                  <Text style={styles.codeLabel}>YOUR CODE</Text>
                  <Text style={styles.codeValue}>
                    {user?.referralCode ?? "BE123456"}
                  </Text>
                </View>
                <Pressable
                  style={styles.shareBtn}
                  onPress={() =>
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
                  }
                >
                  <LinearGradient
                    colors={["#7C3AED", "#4C1D95"]}
                    style={styles.shareBtnGrad}
                  >
                    <Feather name="share-2" size={16} color="#fff" />
                    <Text style={styles.shareBtnText}>Invite</Text>
                  </LinearGradient>
                </Pressable>
              </View>

              <View style={styles.referStats}>
                <View style={styles.referStat}>
                  <Text style={styles.referStatVal}>
                    {user?.totalReferrals ?? 0}
                  </Text>
                  <Text style={styles.referStatLabel}>Friends Joined</Text>
                </View>
                <View style={styles.referStatDivider} />
                <View style={styles.referStat}>
                  <Text style={styles.referStatVal}>
                    ₹{(user?.totalReferrals ?? 0) * 10}
                  </Text>
                  <Text style={styles.referStatLabel}>Earned</Text>
                </View>
                <View style={styles.referStatDivider} />
                <View style={styles.referStat}>
                  <Text style={styles.referStatVal}>₹10</Text>
                  <Text style={styles.referStatLabel}>Per Referral</Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* How to Earn */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Earn More</Text>
          {[
            {
              icon: "smartphone",
              title: "Recharge Mobile",
              desc: "Get 2% cashback on every mobile recharge",
              color: Colors.primary,
            },
            {
              icon: "calendar",
              title: "Daily Check-In",
              desc: "Login every day, earn up to ₹10/day",
              color: Colors.warning,
            },
            {
              icon: "users",
              title: "Refer Friends",
              desc: "₹10 per referral who recharges",
              color: "#7C3AED",
            },
            {
              icon: "gift",
              title: "Scratch Cards",
              desc: "Earn scratch cards on every recharge",
              color: Colors.success,
            },
          ].map((item) => (
            <View key={item.title} style={styles.howItem}>
              <View
                style={[
                  styles.howIcon,
                  { backgroundColor: item.color + "22" },
                ]}
              >
                <Feather name={item.icon as any} size={20} color={item.color} />
              </View>
              <View style={styles.howInfo}>
                <Text style={styles.howTitle}>{item.title}</Text>
                <Text style={styles.howDesc}>{item.desc}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={Colors.textFaint} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: { fontFamily: "Sora_700Bold", fontSize: 24, color: Colors.text },
  headerSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: "rgba(245,158,11,0.3)",
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  streakText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.warning,
  },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: Colors.text,
    marginBottom: 12,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  countBadge: {
    backgroundColor: Colors.accentFaint,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  countText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.accent,
  },
  checkInCard: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checkInGrad: { padding: 20, gap: 16 },
  checkInDays: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },
  dayBox: {
    flex: 1,
    alignItems: "center",
    gap: 3,
    paddingVertical: 8,
    backgroundColor: Colors.backgroundCard,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayBoxCompleted: {
    backgroundColor: "rgba(16,185,129,0.2)",
    borderColor: Colors.success,
  },
  dayBoxToday: {
    backgroundColor: "rgba(245,158,11,0.2)",
    borderColor: Colors.warning,
  },
  dayText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 9,
    color: Colors.textMuted,
  },
  dayReward: {
    fontFamily: "Sora_700Bold",
    fontSize: 9,
    color: Colors.textFaint,
  },
  checkInBtn: { borderRadius: 14, overflow: "hidden" },
  checkInBtnDone: {
    backgroundColor: Colors.successBg,
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.3)",
    borderRadius: 14,
  },
  checkInBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  checkInBtnText: { fontFamily: "Sora_700Bold", fontSize: 14 },
  scratchGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  scratchCard: {
    width: "47%",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowOpacity: 0.3,
    elevation: 6,
  },
  scratchGrad: { padding: 20, minHeight: 130, justifyContent: "center" },
  scratchedContent: { alignItems: "center", gap: 6 },
  scratchedAmount: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 28,
    color: Colors.success,
  },
  scratchedLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    color: Colors.successLight,
  },
  scratchUnscratched: { alignItems: "center", gap: 8 },
  scratchPattern: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    justifyContent: "center",
    width: 80,
  },
  scratchDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  scratchInstructions: {
    fontFamily: "Sora_700Bold",
    fontSize: 13,
    color: "#fff",
  },
  scratchHint: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
  },
  emptyCard: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 32,
    backgroundColor: Colors.backgroundCard,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTitle: {
    fontFamily: "Sora_600SemiBold",
    fontSize: 15,
    color: Colors.textSecondary,
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  referCard: {
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  referGrad: { padding: 20, gap: 16 },
  referTop: { flexDirection: "row", alignItems: "center", gap: 14 },
  referIcon: {
    width: 52,
    height: 52,
    backgroundColor: "rgba(124,58,237,0.15)",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  referInfo: { flex: 1, gap: 3 },
  referTitle: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.text },
  referSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
  codeRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  codeBox: {
    flex: 1,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  codeLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 9,
    color: Colors.textFaint,
    letterSpacing: 1.5,
    marginBottom: 3,
  },
  codeValue: { fontFamily: "Sora_700Bold", fontSize: 18, color: Colors.text },
  shareBtn: { borderRadius: 12, overflow: "hidden" },
  shareBtnGrad: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  shareBtnText: { fontFamily: "Sora_700Bold", fontSize: 14, color: "#fff" },
  referStats: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.backgroundCard,
    borderRadius: 12,
    padding: 14,
  },
  referStat: { flex: 1, alignItems: "center", gap: 3 },
  referStatVal: { fontFamily: "Sora_700Bold", fontSize: 16, color: Colors.text },
  referStatLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    color: Colors.textMuted,
  },
  referStatDivider: { width: 1, height: 30, backgroundColor: Colors.border },
  howItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  howIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  howInfo: { flex: 1, gap: 3 },
  howTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: Colors.text },
  howDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
});
