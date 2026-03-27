import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const STATS = [
  { val: "1.2L+", label: "Happy Users" },
  { val: "99.9%", label: "Uptime" },
  { val: "₹50Cr+", label: "Recharged" },
  { val: "4.6★", label: "Rating" },
];

const FEATURES = [
  { icon: "zap", title: "Instant Activation", desc: "Recharges activate within seconds" },
  { icon: "shield", title: "100% Secure", desc: "256-bit SSL encrypted transactions" },
  { icon: "gift", title: "Cashback Rewards", desc: "Earn on every recharge" },
  { icon: "clock", title: "24/7 Support", desc: "Always here when you need us" },
];

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>About BillEase</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.heroBanner}>
          <LinearGradient colors={["#1B5EED", "#082478"]} style={styles.heroGrad}>
            <LinearGradient colors={["rgba(255,255,255,0.15)", "rgba(255,255,255,0.05)"]} style={styles.logoBox}>
              <Text style={{ fontSize: 40 }}>⚡</Text>
            </LinearGradient>
            <Text style={styles.heroTitle}>BillEase</Text>
            <Text style={styles.heroTagline}>Smart Recharge. Instant Cashback.</Text>
            <Text style={styles.heroVersion}>Version 1.0.0</Text>
          </LinearGradient>
        </View>
        <View style={styles.statsRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.bodyText}>BillEase is India's fastest growing recharge platform, built to make mobile recharges, DTH payments, and utility bills simple, secure, and rewarding. We believe everyone deserves instant service with real cashback rewards.</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose BillEase?</Text>
          {FEATURES.map((f) => (
            <View key={f.title} style={styles.featureRow}>
              <View style={styles.featureIcon}><Feather name={f.icon as any} size={20} color={Colors.accent} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 16 },
  backBtn: { width: 40, height: 40, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontFamily: "Sora_700Bold", fontSize: 18, color: Colors.text },
  heroBanner: { marginHorizontal: 20, marginBottom: 16, borderRadius: 24, overflow: "hidden" },
  heroGrad: { padding: 32, alignItems: "center", gap: 10 },
  logoBox: { width: 80, height: 80, borderRadius: 24, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  heroTitle: { fontFamily: "Sora_800ExtraBold", fontSize: 32, color: "#fff" },
  heroTagline: { fontFamily: "Inter_400Regular", fontSize: 14, color: "rgba(255,255,255,0.7)" },
  heroVersion: { fontFamily: "Inter_500Medium", fontSize: 12, color: "rgba(255,255,255,0.45)" },
  statsRow: { flexDirection: "row", paddingHorizontal: 20, gap: 10, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 14, padding: 12, alignItems: "center", gap: 3 },
  statVal: { fontFamily: "Sora_700Bold", fontSize: 16, color: Colors.accent },
  statLabel: { fontFamily: "Inter_400Regular", fontSize: 10, color: Colors.textMuted },
  section: { paddingHorizontal: 20, marginBottom: 20, gap: 12 },
  sectionTitle: { fontFamily: "Sora_700Bold", fontSize: 16, color: Colors.text },
  bodyText: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textSecondary, lineHeight: 21 },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  featureIcon: { width: 40, height: 40, backgroundColor: Colors.accentFaint, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  featureTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: Colors.text },
  featureDesc: { fontFamily: "Inter_400Regular", fontSize: 12, color: Colors.textMuted },
});
