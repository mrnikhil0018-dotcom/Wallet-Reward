import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const SECTIONS = [
  { title: "Acceptance of Terms", content: "By accessing and using BillEase, you accept and agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use our service." },
  { title: "Service Description", content: "BillEase provides mobile recharge, DTH recharge, and utility bill payment services. We act as an intermediary between you and the service providers." },
  { title: "User Accounts", content: "You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your account credentials." },
  { title: "Payments & Refunds", content: "All payments are processed through secure payment gateways. Refunds for failed transactions are processed within 24-48 hours. See our Refund Policy for details." },
  { title: "Cashback Program", content: "Cashback rewards are credited to your wallet upon successful transaction completion. Cashback rates may vary and are subject to change without prior notice." },
  { title: "Prohibited Uses", content: "You may not use BillEase for any unlawful purpose, to harass others, or to engage in fraudulent activities. Violation may result in account termination." },
  { title: "Limitation of Liability", content: "BillEase shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service." },
  { title: "Changes to Terms", content: "We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms." },
];

export default function TermsScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>Terms of Service</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.content}>
          <Text style={styles.updated}>Last updated: March 2026</Text>
          {SECTIONS.map((s) => (
            <View key={s.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{s.title}</Text>
              <Text style={styles.sectionContent}>{s.content}</Text>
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
  content: { paddingHorizontal: 20, gap: 4 },
  updated: { fontFamily: "Inter_400Regular", fontSize: 12, color: Colors.textMuted, marginBottom: 12, textAlign: "center" },
  section: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 6 },
  sectionTitle: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.accent },
  sectionContent: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textSecondary, lineHeight: 21 },
});
