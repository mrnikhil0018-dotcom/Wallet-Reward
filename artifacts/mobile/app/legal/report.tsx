import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

const ISSUE_TYPES = ["Recharge Failed", "Cashback Not Credited", "App Bug", "Payment Issue", "Wrong Amount Deducted", "Other"];

export default function ReportIssueScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;
  const [issueType, setIssueType] = useState("");
  const [txId, setTxId] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = () => {
    if (!issueType || !desc) { Alert.alert("Required", "Please select issue type and describe the problem"); return; }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Issue Reported!", "We'll investigate and respond within 24-48 hours.", [{ text: "OK", onPress: () => router.back() }]);
  };

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Feather name="arrow-left" size={22} color={Colors.text} /></Pressable>
          <Text style={styles.headerTitle}>Report Issue</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.section}>
          <Text style={styles.label}>ISSUE TYPE</Text>
          <View style={styles.typeGrid}>
            {ISSUE_TYPES.map((t) => (
              <Pressable key={t} style={[styles.typeChip, issueType === t && styles.typeChipActive]} onPress={() => setIssueType(t)}>
                <Text style={[styles.typeText, issueType === t && styles.typeTextActive]}>{t}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={[styles.label, { marginTop: 16 }]}>TRANSACTION ID (OPTIONAL)</Text>
          <TextInput style={styles.input} placeholder="e.g. TXN123456789" placeholderTextColor={Colors.textFaint} value={txId} onChangeText={setTxId} />
          <Text style={[styles.label, { marginTop: 16 }]}>DESCRIBE THE ISSUE</Text>
          <TextInput style={[styles.input, { height: 130, paddingTop: 14 }]} placeholder="Tell us what happened in detail..." placeholderTextColor={Colors.textFaint} value={desc} onChangeText={setDesc} multiline textAlignVertical="top" />
          <Pressable style={styles.submitBtn} onPress={handleSubmit}>
            <LinearGradient colors={["#EF4444", "#DC2626"]} style={styles.submitGrad}>
              <Feather name="alert-triangle" size={16} color="#fff" />
              <Text style={styles.submitText}>Submit Report</Text>
            </LinearGradient>
          </Pressable>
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
  section: { paddingHorizontal: 20, gap: 10 },
  label: { fontFamily: "Inter_700Bold", fontSize: 10, color: Colors.textFaint, letterSpacing: 1.5, marginBottom: 2 },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  typeChip: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 100 },
  typeChipActive: { backgroundColor: Colors.errorBg, borderColor: Colors.error },
  typeText: { fontFamily: "Inter_500Medium", fontSize: 12, color: Colors.textMuted },
  typeTextActive: { color: Colors.errorLight },
  input: { height: 52, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 13, paddingHorizontal: 16, fontFamily: "Inter_400Regular", fontSize: 15, color: Colors.text },
  submitBtn: { borderRadius: 13, overflow: "hidden", shadowColor: Colors.error, shadowOffset: { width: 0, height: 6 }, shadowRadius: 16, shadowOpacity: 0.4, elevation: 8, marginTop: 8 },
  submitGrad: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 14 },
  submitText: { fontFamily: "Sora_700Bold", fontSize: 15, color: "#fff" },
});
