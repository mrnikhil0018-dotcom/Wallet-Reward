import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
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

type ServiceType = "mobile" | "dth" | "electricity" | "broadband";

const SERVICES: { id: ServiceType; label: string; icon: string; color: string }[] = [
  { id: "mobile", label: "Mobile", icon: "smartphone", color: "#1B5EED" },
  { id: "dth", label: "DTH", icon: "tv", color: "#7C3AED" },
  { id: "electricity", label: "Electricity", icon: "zap", color: "#F59E0B" },
  { id: "broadband", label: "Broadband", icon: "wifi", color: "#10B981" },
];

const OPERATORS = ["Airtel", "Jio", "Vi", "BSNL"];
const DTH_OPERATORS = ["Tata Play", "Dish TV", "Sun Direct", "Airtel Digital TV"];

const QUICK_AMOUNTS = [99, 199, 239, 299, 399, 599];

export default function RechargeScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 70;

  const [activeService, setActiveService] = useState<ServiceType>("mobile");
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [operator, setOperator] = useState("Airtel");

  const operators = activeService === "dth" ? DTH_OPERATORS : OPERATORS;

  const handleProceed = () => {
    if (!number || number.length < 10) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push({
      pathname: "/recharge/plans",
      params: {
        service: activeService,
        number,
        operator,
        amount,
      },
    });
  };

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
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Recharge</Text>
            <Text style={styles.headerSub}>Bills & Utilities</Text>
          </View>
          <View style={styles.cashbackPill}>
            <Feather name="trending-up" size={14} color={Colors.success} />
            <Text style={styles.cashbackText}>Up to 5% Cashback</Text>
          </View>
        </View>

        {/* Service Type Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.serviceTabs}
        >
          {SERVICES.map((svc) => (
            <Pressable
              key={svc.id}
              style={[
                styles.serviceTab,
                activeService === svc.id && styles.serviceTabActive,
              ]}
              onPress={() => {
                setActiveService(svc.id);
                Haptics.selectionAsync();
              }}
            >
              {activeService === svc.id ? (
                <LinearGradient
                  colors={["#1B5EED", "#082478"]}
                  style={styles.serviceTabGrad}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Feather name={svc.icon as any} size={16} color="#fff" />
                  <Text style={[styles.serviceTabText, { color: "#fff" }]}>
                    {svc.label}
                  </Text>
                </LinearGradient>
              ) : (
                <View style={styles.serviceTabInner}>
                  <Feather name={svc.icon as any} size={16} color={Colors.textMuted} />
                  <Text style={styles.serviceTabText}>{svc.label}</Text>
                </View>
              )}
            </Pressable>
          ))}
        </ScrollView>

        {/* Main Card */}
        <View style={styles.formCard}>
          <View style={styles.cardGlow} />

          {/* Operator Selection */}
          <Text style={styles.fieldLabel}>SELECT OPERATOR</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.operatorRow}
          >
            {operators.map((op) => (
              <Pressable
                key={op}
                style={[
                  styles.operatorChip,
                  operator === op && styles.operatorChipActive,
                ]}
                onPress={() => {
                  setOperator(op);
                  Haptics.selectionAsync();
                }}
              >
                <Text
                  style={[
                    styles.operatorText,
                    operator === op && styles.operatorTextActive,
                  ]}
                >
                  {op}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* Number Input */}
          <Text style={[styles.fieldLabel, { marginTop: 16 }]}>
            {activeService === "mobile"
              ? "MOBILE NUMBER"
              : activeService === "dth"
              ? "SUBSCRIBER ID"
              : activeService === "electricity"
              ? "CONSUMER NUMBER"
              : "ACCOUNT NUMBER"}
          </Text>
          <View style={styles.inputRow}>
            <View style={styles.inputIcon}>
              <Feather
                name={
                  activeService === "mobile"
                    ? "smartphone"
                    : activeService === "dth"
                    ? "tv"
                    : activeService === "electricity"
                    ? "zap"
                    : "wifi"
                }
                size={18}
                color={Colors.accent}
              />
            </View>
            <TextInput
              style={styles.input}
              placeholder={
                activeService === "mobile" ? "Enter 10-digit number" : "Enter number"
              }
              placeholderTextColor={Colors.textFaint}
              keyboardType="number-pad"
              maxLength={activeService === "mobile" ? 10 : 15}
              value={number}
              onChangeText={setNumber}
            />
            {number.length > 0 && (
              <Pressable onPress={() => setNumber("")} style={styles.clearBtn}>
                <Feather name="x-circle" size={18} color={Colors.textMuted} />
              </Pressable>
            )}
          </View>

          {/* Amount */}
          <Text style={[styles.fieldLabel, { marginTop: 16 }]}>AMOUNT (₹)</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputIcon}>
              <Text style={styles.rupeeSign}>₹</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              placeholderTextColor={Colors.textFaint}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          {/* Quick Amounts */}
          <View style={styles.quickAmounts}>
            {QUICK_AMOUNTS.map((amt) => (
              <Pressable
                key={amt}
                style={[
                  styles.quickChip,
                  amount === String(amt) && styles.quickChipActive,
                ]}
                onPress={() => {
                  setAmount(String(amt));
                  Haptics.selectionAsync();
                }}
              >
                <Text
                  style={[
                    styles.quickText,
                    amount === String(amt) && styles.quickTextActive,
                  ]}
                >
                  ₹{amt}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Cashback Info */}
          {amount && Number(amount) >= 99 && (
            <View style={styles.cashbackInfo}>
              <Feather name="gift" size={14} color={Colors.success} />
              <Text style={styles.cashbackInfoText}>
                You'll earn ₹{Math.floor(Number(amount) * 0.02)} cashback on this recharge
              </Text>
            </View>
          )}

          {/* Browse Plans Link */}
          <Pressable
            style={styles.browsePlans}
            onPress={() => {
              Haptics.selectionAsync();
              router.push({
                pathname: "/recharge/plans",
                params: { service: activeService, operator, number },
              });
            }}
          >
            <Feather name="list" size={14} color={Colors.accent} />
            <Text style={styles.browsePlansText}>Browse {operator} Plans</Text>
            <Feather name="chevron-right" size={14} color={Colors.accent} />
          </Pressable>
        </View>

        {/* Proceed Button */}
        <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
          <Pressable
            style={({ pressed }) => [
              styles.proceedBtn,
              {
                opacity: !number || number.length < 10 || !amount ? 0.5 : pressed ? 0.85 : 1,
              },
            ]}
            onPress={handleProceed}
            disabled={!number || number.length < 10 || !amount}
          >
            <LinearGradient
              colors={["#1B5EED", "#1040C1"]}
              style={styles.proceedGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.proceedText}>Proceed to Pay</Text>
              <Feather name="arrow-right" size={20} color="#fff" />
            </LinearGradient>
          </Pressable>
        </View>

        {/* Trust Badges */}
        <View style={styles.trustRow}>
          {["100% Secure", "Instant Activation", "24/7 Support"].map((t) => (
            <View key={t} style={styles.trustBadge}>
              <Feather name="check-circle" size={12} color={Colors.success} />
              <Text style={styles.trustText}>{t}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 24,
    color: Colors.text,
  },
  headerSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  cashbackPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: Colors.successBg,
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.3)",
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  cashbackText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.success,
  },
  serviceTabs: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  serviceTab: {
    borderRadius: 12,
    overflow: "hidden",
  },
  serviceTabActive: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    shadowOpacity: 0.4,
    elevation: 4,
  },
  serviceTabGrad: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  serviceTabInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
  },
  serviceTabText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  formCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 24,
    padding: 20,
    position: "relative",
    overflow: "hidden",
  },
  cardGlow: {
    position: "absolute",
    top: 0,
    left: "20%",
    right: "20%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  fieldLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    color: Colors.textFaint,
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  operatorRow: {
    gap: 8,
  },
  operatorChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
  },
  operatorChipActive: {
    backgroundColor: "rgba(27,94,237,0.2)",
    borderColor: Colors.primary,
  },
  operatorText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  operatorTextActive: {
    color: Colors.accent,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    height: 54,
    paddingHorizontal: 14,
    gap: 10,
  },
  inputIcon: {
    width: 24,
    alignItems: "center",
  },
  rupeeSign: {
    fontFamily: "Sora_700Bold",
    fontSize: 18,
    color: Colors.accent,
  },
  input: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    color: Colors.text,
  },
  clearBtn: {
    padding: 4,
  },
  quickAmounts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  quickChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
  },
  quickChipActive: {
    backgroundColor: "rgba(27,94,237,0.2)",
    borderColor: Colors.primary,
  },
  quickText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  quickTextActive: {
    color: Colors.accent,
  },
  cashbackInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.successBg,
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
  },
  cashbackInfoText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.success,
    flex: 1,
  },
  browsePlans: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  browsePlansText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.accent,
    flex: 1,
  },
  proceedBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    shadowOpacity: 0.5,
    elevation: 10,
  },
  proceedGrad: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  proceedText: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: "#fff",
  },
  trustRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 20,
    paddingHorizontal: 20,
    flexWrap: "wrap",
  },
  trustBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  trustText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    color: Colors.textMuted,
  },
});
