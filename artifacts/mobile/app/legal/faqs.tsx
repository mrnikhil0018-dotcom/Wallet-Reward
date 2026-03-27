import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const FAQS = [
  { q: "How do I recharge my mobile?", a: "Go to the Recharge tab, enter your mobile number, select operator, choose a plan or enter amount, and pay." },
  { q: "Which operators are supported?", a: "We support Airtel, Jio, Vi (Vodafone Idea), and BSNL for mobile recharges. We also support major DTH providers." },
  { q: "How quickly is recharge activated?", a: "Most recharges activate within 30 seconds to 2 minutes. In rare cases, it may take up to 30 minutes." },
  { q: "What payment methods are accepted?", a: "We accept UPI (GPay, PhonePe, etc.), credit/debit cards, net banking, and your BillEase wallet." },
  { q: "What is the minimum recharge amount?", a: "The minimum recharge amount depends on the operator. Generally, it's ₹10 for mobile recharges." },
  { q: "How does cashback work?", a: "You earn cashback (typically 2-5%) on every successful recharge. Cashback is instantly credited to your BillEase wallet." },
  { q: "Can I use wallet cashback for recharges?", a: "Yes! Your wallet balance can be used to pay for future recharges directly." },
  { q: "What if my recharge fails?", a: "Failed transactions are automatically refunded within 24-48 hours. You'll receive a notification once refunded." },
  { q: "Is my payment information secure?", a: "Yes. We use 256-bit SSL encryption. We never store your card details on our servers." },
  { q: "How do I check my transaction history?", a: "Go to Profile > Transaction History or click 'View All' on the Home screen." },
];

export default function FAQsScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>FAQs</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.content}>
          <Text style={styles.subheader}>Frequently Asked Questions</Text>
          {FAQS.map((faq, idx) => (
            <Pressable key={idx} style={[styles.faqCard, expanded === idx && styles.faqCardOpen]} onPress={() => setExpanded(expanded === idx ? null : idx)}>
              <View style={styles.faqTop}>
                <Text style={styles.faqQ}>{faq.q}</Text>
                <Feather name={expanded === idx ? "chevron-up" : "chevron-down"} size={18} color={Colors.accent} />
              </View>
              {expanded === idx && <Text style={styles.faqA}>{faq.a}</Text>}
            </Pressable>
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
  content: { paddingHorizontal: 20, gap: 10 },
  subheader: { fontFamily: "Sora_700Bold", fontSize: 16, color: Colors.text, marginBottom: 6 },
  faqCard: { backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 14, padding: 16, gap: 10 },
  faqCardOpen: { borderColor: Colors.primary, backgroundColor: "rgba(27,94,237,0.08)" },
  faqTop: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  faqQ: { fontFamily: "Inter_600SemiBold", fontSize: 13, color: Colors.text, flex: 1, lineHeight: 20 },
  faqA: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
});
