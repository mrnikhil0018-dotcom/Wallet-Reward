import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const FAQ_SECTIONS = [
  {
    id: "recharge",
    icon: "smartphone",
    title: "Recharge Issues",
    color: Colors.accent,
    items: [
      {
        q: "My recharge failed but money deducted. What now?",
        a: "Failed recharges are automatically refunded within 24-48 hours. If it's been longer, please contact us with the transaction ID.",
      },
      {
        q: "Recharge successful but plan not activated?",
        a: "Sometimes operator systems take a few minutes. Wait 15 minutes and restart your phone. If still not activated, raise a complaint.",
      },
    ],
  },
  {
    id: "cashback",
    icon: "trending-up",
    title: "Cashback & Wallet",
    color: Colors.success,
    items: [
      {
        q: "When does cashback get credited?",
        a: "Cashback is added instantly after a successful recharge. You'll see it in your wallet immediately.",
      },
      {
        q: "Can I withdraw cashback to bank?",
        a: "Yes, add your UPI ID in Profile, then withdraw. Minimum withdrawal is ₹10.",
      },
    ],
  },
  {
    id: "scratch",
    icon: "gift",
    title: "Scratch Cards",
    color: "#7C3AED",
    items: [
      {
        q: "How do I get scratch cards?",
        a: "Every successful recharge gives you a scratch card. Tap on it to reveal your reward.",
      },
      {
        q: "I scratched but cashback not added?",
        a: "After scratching, the amount is automatically added to your wallet. Check your transaction history.",
      },
    ],
  },
  {
    id: "referral",
    icon: "users",
    title: "Referral Program",
    color: Colors.warning,
    items: [
      {
        q: "How do I refer a friend?",
        a: "Go to Earn page, copy your referral code, and share it. When your friend signs up, you'll get ₹10 pending reward.",
      },
    ],
  },
  {
    id: "security",
    icon: "shield",
    title: "Account & Security",
    color: Colors.error,
    items: [
      {
        q: "I forgot my login credentials?",
        a: "Use phone OTP login — just enter your mobile number to receive a new OTP each time.",
      },
      {
        q: "Is my data safe?",
        a: "Yes, we use 256-bit SSL encryption and never share your personal data with third parties.",
      },
    ],
  },
];

export default function HelpCenterScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const [expanded, setExpanded] = useState<string | null>(null);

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
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={22} color={Colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Help Center</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.heroBanner}>
          <LinearGradient colors={["#1B5EED22", "#082478"]} style={styles.heroGrad}>
            <Feather name="help-circle" size={32} color={Colors.accent} />
            <Text style={styles.heroTitle}>How can we help?</Text>
            <Text style={styles.heroSub}>
              Find answers to common questions below
            </Text>
          </LinearGradient>
        </View>

        {FAQ_SECTIONS.map((section) => (
          <View key={section.id} style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionIcon, { backgroundColor: section.color + "22" }]}>
                <Feather name={section.icon as any} size={18} color={section.color} />
              </View>
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
            {section.items.map((item, idx) => {
              const key = `${section.id}-${idx}`;
              const isOpen = expanded === key;
              return (
                <Pressable
                  key={key}
                  style={[styles.faqItem, isOpen && styles.faqItemOpen]}
                  onPress={() => setExpanded(isOpen ? null : key)}
                >
                  <View style={styles.faqQuestion}>
                    <Text style={styles.faqQ}>{item.q}</Text>
                    <Feather
                      name={isOpen ? "chevron-up" : "chevron-down"}
                      size={18}
                      color={Colors.accent}
                    />
                  </View>
                  {isOpen && <Text style={styles.faqA}>{item.a}</Text>}
                </Pressable>
              );
            })}
          </View>
        ))}

        <Pressable
          style={styles.contactCard}
          onPress={() => router.push("/legal/contact")}
        >
          <Feather name="mail" size={20} color={Colors.accent} />
          <View style={{ flex: 1 }}>
            <Text style={styles.contactTitle}>Still need help?</Text>
            <Text style={styles.contactSub}>Contact our support team</Text>
          </View>
          <Feather name="chevron-right" size={18} color={Colors.textFaint} />
        </Pressable>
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
  backBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontFamily: "Sora_700Bold", fontSize: 18, color: Colors.text },
  heroBanner: { marginHorizontal: 20, marginBottom: 24, borderRadius: 20, overflow: "hidden", borderWidth: 1, borderColor: Colors.border },
  heroGrad: { padding: 24, alignItems: "center", gap: 8 },
  heroTitle: { fontFamily: "Sora_700Bold", fontSize: 22, color: Colors.text },
  heroSub: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textMuted, textAlign: "center" },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  sectionIcon: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  sectionTitle: { fontFamily: "Sora_700Bold", fontSize: 14, color: Colors.text },
  faqItem: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    gap: 10,
  },
  faqItemOpen: { borderColor: Colors.primary, backgroundColor: "rgba(27,94,237,0.08)" },
  faqQuestion: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  faqQ: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.text, flex: 1, lineHeight: 20 },
  faqA: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginHorizontal: 20,
    backgroundColor: Colors.accentFaint,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  contactTitle: { fontFamily: "Inter_600SemiBold", fontSize: 14, color: Colors.text },
  contactSub: { fontFamily: "Inter_400Regular", fontSize: 12, color: Colors.textMuted },
});
