import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

const STEPS = [
  "Connecting to payment gateway...",
  "Verifying payment details...",
  "Processing with operator...",
  "Activating plan...",
  "Generating receipt...",
];

export default function ProcessingScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const { amount, operator, number, cashback, planDesc, validity, data, service } =
    useLocalSearchParams<{
      amount: string;
      operator: string;
      number: string;
      cashback: string;
      planDesc: string;
      validity: string;
      data: string;
      service: string;
    }>();

  const { addTransaction, addCashback } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const spinAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 600, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    ).start();

    const interval = setInterval(() => {
      setStepIdx((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 900);

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 4500,
      useNativeDriver: false,
    }).start();

    const timeout = setTimeout(async () => {
      clearInterval(interval);
      const desc = `${operator} ${service ?? "mobile"} recharge - ${planDesc ?? `₹${amount}`}`;
      await addTransaction({
        type: "recharge",
        amount: Number(amount),
        description: desc,
        status: "success",
        operator: operator as any,
        mobile: number,
      });
      if (Number(cashback) > 0) {
        await addCashback(Number(cashback), `Cashback on ₹${amount} ${operator} recharge`);
      }
      router.replace({
        pathname: "/recharge/success",
        params: { amount, operator, number, cashback, validity, data },
      });
    }, 4800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.content}>
        {/* Logo */}
        <Animated.View style={[styles.logoWrap, { transform: [{ scale: pulseAnim }] }]}>
          <LinearGradient
            colors={["#1B5EED", "#082478"]}
            style={styles.logoBox}
          >
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
              <Feather name="zap" size={40} color="#fff" />
            </Animated.View>
          </LinearGradient>
          <View style={styles.glowRing} />
        </Animated.View>

        <Text style={styles.title}>Processing Recharge</Text>
        <Text style={styles.sub}>Please wait, do not close the app</Text>

        {/* Order Info */}
        <View style={styles.orderCard}>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Number</Text>
            <Text style={styles.orderValue}>+91 {number}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Operator</Text>
            <Text style={styles.orderValue}>{operator}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Amount</Text>
            <Text style={[styles.orderValue, { color: Colors.accent }]}>
              ₹{amount}
            </Text>
          </View>
          {validity && (
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Validity</Text>
              <Text style={styles.orderValue}>{validity}</Text>
            </View>
          )}
        </View>

        {/* Progress Bar */}
        <View style={styles.progressWrap}>
          <View style={styles.progressBg}>
            <Animated.View
              style={[styles.progressFill, { width: progressWidth as any }]}
            />
          </View>
        </View>

        {/* Steps */}
        <View style={styles.stepsWrap}>
          {STEPS.map((step, idx) => (
            <View key={step} style={styles.stepRow}>
              <View
                style={[
                  styles.stepDot,
                  idx <= stepIdx && styles.stepDotActive,
                  idx < stepIdx && styles.stepDotDone,
                ]}
              >
                {idx < stepIdx && (
                  <Feather name="check" size={10} color="#fff" />
                )}
              </View>
              <Text
                style={[
                  styles.stepText,
                  idx <= stepIdx && styles.stepTextActive,
                ]}
              >
                {step}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.secureRow}>
          <Feather name="lock" size={13} color={Colors.success} />
          <Text style={styles.secureText}>Secured with 256-bit SSL</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
  logoWrap: { position: "relative", alignItems: "center", justifyContent: "center" },
  logoBox: {
    width: 100,
    height: 100,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 32,
    shadowOpacity: 0.7,
    elevation: 16,
  },
  glowRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: "rgba(27,94,237,0.3)",
  },
  title: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 26,
    color: Colors.text,
    textAlign: "center",
  },
  sub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: "center",
    marginTop: -12,
  },
  orderCard: {
    width: "100%",
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  orderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  orderValue: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.text,
  },
  progressWrap: { width: "100%" },
  progressBg: {
    height: 4,
    backgroundColor: Colors.backgroundCard,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  stepsWrap: { width: "100%", gap: 10 },
  stepRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stepDotActive: {
    backgroundColor: "rgba(27,94,237,0.3)",
    borderColor: Colors.primary,
  },
  stepDotDone: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  stepText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textFaint,
  },
  stepTextActive: { color: Colors.textSecondary },
  secureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  secureText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
});
