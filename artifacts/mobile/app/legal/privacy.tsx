import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const SECTIONS = [
  { title: "Information We Collect", content: "We collect your mobile number, name, email address, and transaction history. We also collect device information for security purposes." },
  { title: "How We Use Your Information", content: "Your information is used to process transactions, provide customer support, send important notifications, and improve our services." },
  { title: "Data Security", content: "We use 256-bit SSL encryption to protect your data. We never store your payment card details on our servers." },
  { title: "Data Sharing", content: "We do not sell or rent your personal information to third parties. We may share data with payment processors and telecom operators to complete transactions." },
  { title: "Cookies", content: "We use cookies to improve your experience. You can disable cookies in your browser settings, though this may affect some features." },
  { title: "Your Rights", content: "You have the right to access, update, or delete your personal data. Contact our support team to exercise these rights." },
  { title: "Children's Privacy", content: "BillEase is not intended for users under 18. We do not knowingly collect information from minors." },
  { title: "Contact Us", content: "For privacy-related concerns, contact us at privacy@billease.in or call our support line." },
];

export default function PrivacyScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>Privacy Policy</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.content}>
          <View style={styles.secureBanner}>
            <Feather name="shield" size={20} color={Colors.success} />
            <Text style={styles.secureText}>Your data is protected with 256-bit SSL encryption</Text>
          </View>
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
  secureBanner: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: Colors.successBg, borderWidth: 1, borderColor: "rgba(16,185,129,0.3)", borderRadius: 14, padding: 14, marginBottom: 12 },
  secureText: { fontFamily: "Inter_500Medium", fontSize: 13, color: Colors.success, flex: 1 },
  updated: { fontFamily: "Inter_400Regular", fontSize: 12, color: Colors.textMuted, marginBottom: 12, textAlign: "center" },
  section: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 6 },
  sectionTitle: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.accent },
  sectionContent: { fontFamily: "Inter_400Regular", fontSize: 13, color: Colors.textSecondary, lineHeight: 21 },
});
