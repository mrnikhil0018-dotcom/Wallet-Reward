import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

export default function SuccessScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const { amount, operator, number, cashback, validity, data } =
    useLocalSearchParams<{
      amount: string;
      operator: string;
      number: string;
      cashback: string;
      validity: string;
      data: string;
    }>();

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, { toValue: -8, duration: 400, useNativeDriver: true }),
        Animated.timing(bounceAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Celebration particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.particle,
            {
              top: 80 + Math.random() * 200,
              left: 20 + (i * 40),
              backgroundColor: [
                Colors.primary, Colors.success, Colors.warning,
                Colors.accent, "#7C3AED", "#EF4444",
              ][i % 6],
            },
          ]}
        />
      ))}

      <View style={styles.content}>
        {/* Success Icon */}
        <Animated.View
          style={[
            styles.successWrap,
            {
              transform: [
                { scale: scaleAnim },
                { translateY: bounceAnim },
              ],
            },
          ]}
        >
          <LinearGradient
            colors={["#10B981", "#059669"]}
            style={styles.successCircle}
          >
            <Feather name="check" size={52} color="#fff" />
          </LinearGradient>
          <View style={styles.successGlow} />
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, alignItems: "center", gap: 6 }}>
          <Text style={styles.successTitle}>Recharge Successful!</Text>
          <Text style={styles.successSub}>
            {operator} recharge of ₹{amount} was activated
          </Text>
        </Animated.View>

        {/* Details Card */}
        <Animated.View style={[styles.detailsCard, { opacity: fadeAnim }]}>
          <View style={styles.detailsHeader}>
            <Text style={styles.detailsHeaderLabel}>TRANSACTION DETAILS</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Mobile Number</Text>
            <Text style={styles.detailValue}>+91 {number}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Operator</Text>
            <Text style={styles.detailValue}>{operator}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Amount</Text>
            <Text style={[styles.detailValue, { color: Colors.success }]}>₹{amount}</Text>
          </View>
          {validity && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Validity</Text>
              <Text style={styles.detailValue}>{validity}</Text>
            </View>
          )}
          {data && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Data</Text>
              <Text style={styles.detailValue}>{data}</Text>
            </View>
          )}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status</Text>
            <View style={styles.successBadge}>
              <Feather name="check-circle" size={12} color={Colors.success} />
              <Text style={styles.successBadgeText}>SUCCESS</Text>
            </View>
          </View>
        </Animated.View>

        {/* Cashback Banner */}
        {Number(cashback) > 0 && (
          <Animated.View style={[styles.cashbackBanner, { opacity: fadeAnim }]}>
            <LinearGradient
              colors={["rgba(16,185,129,0.15)", "rgba(16,185,129,0.05)"]}
              style={styles.cashbackGrad}
            >
              <View style={styles.cashbackIcon}>
                <Feather name="gift" size={22} color={Colors.success} />
              </View>
              <View>
                <Text style={styles.cashbackTitle}>
                  ₹{cashback} Cashback Earned!
                </Text>
                <Text style={styles.cashbackSub}>
                  Added to your BillEase wallet
                </Text>
              </View>
            </LinearGradient>
          </Animated.View>
        )}

        {/* Actions */}
        <Animated.View style={[styles.actionsRow, { opacity: fadeAnim }]}>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.push("/history")}
          >
            <Feather name="clock" size={16} color={Colors.accent} />
            <Text style={styles.secondaryBtnText}>History</Text>
          </Pressable>

          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.replace("/(tabs)")}
          >
            <LinearGradient
              colors={["#1B5EED", "#082478"]}
              style={styles.primaryBtnGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.primaryBtnText}>Back to Home</Text>
              <Feather name="home" size={16} color="#fff" />
            </LinearGradient>
          </Pressable>
        </Animated.View>

        <Pressable
          onPress={() => router.replace("/(tabs)/recharge")}
          style={styles.rechargeAgainBtn}
        >
          <Text style={styles.rechargeAgainText}>Recharge Another Number</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  particle: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.6,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
  successWrap: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  successCircle: {
    width: 110,
    height: 110,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 32,
    shadowOpacity: 0.6,
    elevation: 16,
  },
  successGlow: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.25)",
  },
  successTitle: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 28,
    color: Colors.text,
    textAlign: "center",
  },
  successSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: "center",
  },
  detailsCard: {
    width: "100%",
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    overflow: "hidden",
  },
  detailsHeader: {
    backgroundColor: Colors.backgroundCardStrong,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailsHeaderLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    color: Colors.textFaint,
    letterSpacing: 1.5,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  detailValue: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.text,
  },
  successBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.successBg,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  successBadgeText: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    color: Colors.success,
    letterSpacing: 0.5,
  },
  cashbackBanner: { width: "100%", borderRadius: 16, overflow: "hidden" },
  cashbackGrad: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.3)",
    borderRadius: 16,
  },
  cashbackIcon: {
    width: 44,
    height: 44,
    backgroundColor: Colors.successBg,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cashbackTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: Colors.success,
  },
  cashbackSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
  actionsRow: { flexDirection: "row", gap: 12, width: "100%" },
  secondaryBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Colors.accentFaint,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 14,
    paddingVertical: 14,
  },
  secondaryBtnText: {
    fontFamily: "Sora_700Bold",
    fontSize: 14,
    color: Colors.accent,
  },
  primaryBtn: {
    flex: 2,
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    shadowOpacity: 0.5,
    elevation: 8,
  },
  primaryBtnGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
  },
  primaryBtnText: { fontFamily: "Sora_700Bold", fontSize: 14, color: "#fff" },
  rechargeAgainBtn: { paddingVertical: 8 },
  rechargeAgainText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.accent,
    textDecorationLine: "underline",
  },
});
