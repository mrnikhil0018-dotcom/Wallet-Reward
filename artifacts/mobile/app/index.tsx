import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { useApp } from "@/context/AppContext";

export default function SplashScreen() {
  const { isLoggedIn } = useApp();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        if (isLoggedIn) {
          router.replace("/(tabs)");
        } else {
          router.replace("/login");
        }
      }, 800);
    });
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.orb1, StyleSheet.absoluteFillObject as any]} />
      <View style={[styles.orb2, StyleSheet.absoluteFillObject as any]} />

      <Animated.View
        style={[
          styles.center,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <Animated.View
          style={[
            styles.glowRing,
            {
              opacity: glowAnim,
              transform: [
                {
                  scale: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1.2],
                  }),
                },
              ],
            },
          ]}
        />
        <LinearGradient
          colors={["#1B5EED", "#082478"]}
          style={styles.iconBox}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.bolt}>⚡</Text>
        </LinearGradient>

        <Text style={styles.logo}>
          Bill<Text style={styles.logoBlue}>Ease</Text>
        </Text>
        <Text style={styles.tagline}>Smart Recharge. Instant Cashback.</Text>

        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>INDIA'S MOST TRUSTED</Text>
        </View>
      </Animated.View>

      <Animated.View
        style={[styles.bottom, { opacity: fadeAnim, paddingBottom: insets.bottom + 32 }]}
      >
        <Text style={styles.version}>Version 1.0</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  orb1: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "transparent",
    top: -150,
    left: -100,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 120,
    shadowOpacity: 0.35,
    elevation: 0,
  },
  orb2: {
    position: "absolute",
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: "transparent",
    bottom: -80,
    right: -60,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 100,
    shadowOpacity: 0.12,
    elevation: 0,
  },
  center: {
    alignItems: "center",
    gap: 12,
  },
  glowRing: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: "rgba(27,94,237,0.3)",
    backgroundColor: "transparent",
  },
  iconBox: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 30,
    shadowOpacity: 0.6,
    elevation: 20,
  },
  bolt: {
    fontSize: 48,
  },
  logo: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 42,
    color: Colors.text,
    letterSpacing: -1,
    marginTop: 8,
  },
  logoBlue: {
    color: Colors.accent,
  },
  tagline: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: Colors.textMuted,
    letterSpacing: 0.3,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(27,94,237,0.15)",
    borderWidth: 1,
    borderColor: "rgba(27,94,237,0.3)",
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 8,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  badgeText: {
    fontFamily: "Sora_700Bold",
    fontSize: 10,
    color: Colors.accentLight,
    letterSpacing: 1,
  },
  bottom: {
    position: "absolute",
    bottom: 0,
    alignItems: "center",
  },
  version: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textFaint,
  },
});
