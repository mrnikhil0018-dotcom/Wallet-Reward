import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const SECTIONS = [
  { title: "Failed Transactions", content: "If your recharge fails due to a technical error or network issue, the deducted amount will be automatically refunded to your original payment method within 24-48 hours." },
  { title: "Processing Time", content: "UPI refunds: 24-48 hours\nCredit/Debit Card: 5-7 business days\nNet Banking: 3-5 business days\nBillEase Wallet: Instant" },
  { title: "Cashback Refunds", content: "Cashback earned on a transaction will be reversed if the original transaction is refunded. Cashback in wallet cannot be withdrawn as refund." },
  { title: "Eligibility", content: "Refunds are only applicable for failed transactions. Successfully completed recharges and plan activations are non-refundable as they involve third-party services." },
  { title: "How to Request", content: "Refunds for eligible transactions are processed automatically. If you don't receive your refund within the stipulated time, please contact our support team with your transaction ID." },
  { title: "Non-Refundable Cases", content: "Recharges that are successfully activated, incorrect numbers entered by users, transactions where cashback has already been utilized, and plans that have been partially used." },
];

export default function RefundScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>Refund Policy</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.content}>
          <View style={styles.infoBanner}>
            <Feather name="refresh-ccw" size={20} color={Colors.accent} />
            <Text style={styles.infoText}>Automatic refunds for all failed transactions within 24-48 hours</Text>
          </View>
          <Text style={styles.updated}>Last updated: March 2026</Text>
          {SECTIONS.map((s) => (
            <View key={s.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{s.title}</Text>
              <Text style={styles.sectionContent}>{s.content}</Text>
            </View>
          ))}
          <View style={styles.contactCard}>
            <Feather name="mail" size={16} color={Colors.accent} />
            <Text style={styles.contactText}>For refund queries: refunds@billease.in</Text>
          </View>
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
  infoBanner: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: Colors.accentFaint, borderWidth: 1, borderColor: Colors.borderLight, borderRadius: 14, padding: 14, marginBottom: 12 },
  infoText: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.accent, flex: 1, lineHeight: 20 },
  updated: { fontFamily: "Inter_400Regular", fontSize: 12, color: Colors.textMuted, marginBottom: 12, textAlign: "center" },
  section: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 6 },
  sectionTitle: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.accent },
  sectionContent: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textSecondary, lineHeight: 21 },
  contactCard: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: Colors.accentFaint, borderRadius: 12, padding: 14, marginTop: 8 },
  contactText: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.accent },
});
