import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

const CONTACT_OPTIONS = [
  { icon: "mail", label: "Email Support", value: "support@billease.in", color: Colors.primary },
  { icon: "phone", label: "Phone Support", value: "+91 1800-123-4567", color: Colors.success },
  { icon: "message-circle", label: "WhatsApp", value: "+91 9876543210", color: "#25D366" },
];

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = () => {
    if (!name || !message) {
      Alert.alert("Required", "Please fill in all fields");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Message Sent!", "Our team will respond within 24 hours.", [
      { text: "OK", onPress: () => router.back() },
    ]);
    setName("");
    setMessage("");
    setSubject("");
  };

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient colors={["#060D1F", "#0C1A3B", "#060D1F"]} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={22} color={Colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Contact Us</Text>
          <View style={{ width: 40 }} />
        </View>

        {CONTACT_OPTIONS.map((opt) => (
          <Pressable key={opt.label} style={styles.contactCard} onPress={() => Haptics.selectionAsync()}>
            <View style={[styles.contactIcon, { backgroundColor: opt.color + "22" }]}>
              <Feather name={opt.icon as any} size={20} color={opt.color} />
            </View>
            <View>
              <Text style={styles.contactLabel}>{opt.label}</Text>
              <Text style={styles.contactValue}>{opt.value}</Text>
            </View>
            <Feather name="external-link" size={16} color={Colors.textFaint} style={{ marginLeft: "auto" }} />
          </Pressable>
        ))}

        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Send a Message</Text>
          <TextInput style={styles.input} placeholder="Your Name" placeholderTextColor={Colors.textFaint} value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Subject" placeholderTextColor={Colors.textFaint} value={subject} onChangeText={setSubject} />
          <TextInput style={[styles.input, styles.textarea]} placeholder="Describe your issue..." placeholderTextColor={Colors.textFaint} value={message} onChangeText={setMessage} multiline numberOfLines={4} textAlignVertical="top" />
          <Pressable style={styles.submitBtn} onPress={handleSubmit}>
            <LinearGradient colors={["#1B5EED", "#082478"]} style={styles.submitGrad}>
              <Text style={styles.submitText}>Send Message</Text>
              <Feather name="send" size={16} color="#fff" />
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
  contactCard: { flexDirection: "row", alignItems: "center", gap: 14, marginHorizontal: 20, marginBottom: 12, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 16, padding: 16 },
  contactIcon: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  contactLabel: { fontFamily: "Inter_500Medium", fontSize: 12, color: Colors.textMuted },
  contactValue: { fontFamily: "Sora_700Bold", fontSize: 14, color: Colors.text },
  formSection: { paddingHorizontal: 20, marginTop: 8, gap: 12 },
  formTitle: { fontFamily: "Sora_700Bold", fontSize: 16, color: Colors.text, marginBottom: 4 },
  input: { height: 52, backgroundColor: Colors.backgroundCard, borderWidth: 1, borderColor: Colors.border, borderRadius: 13, paddingHorizontal: 16, fontFamily: "Inter_400Regular", fontSize: 15, color: Colors.text },
  textarea: { height: 120, paddingTop: 14 },
  submitBtn: { borderRadius: 13, overflow: "hidden", shadowColor: Colors.primary, shadowOffset: { width: 0, height: 6 }, shadowRadius: 16, shadowOpacity: 0.4, elevation: 8 },
  submitGrad: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingVertical: 14 },
  submitText: { fontFamily: "Sora_700Bold", fontSize: 15, color: "#fff" },
});
