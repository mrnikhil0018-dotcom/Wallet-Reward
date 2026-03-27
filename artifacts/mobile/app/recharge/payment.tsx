import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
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
import { useApp } from "@/context/AppContext";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI / GPay / PhonePe", icon: "smartphone", color: "#10B981" },
  { id: "wallet", label: "BillEase Wallet", icon: "credit-card", color: "#1B5EED" },
  { id: "card", label: "Credit / Debit Card", icon: "credit-card", color: "#7C3AED" },
  { id: "netbanking", label: "Net Banking", icon: "globe", color: "#F59E0B" },
];

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const { walletBalance } = useApp();

  const { service, number, operator, amount, planDesc, validity, data } =
    useLocalSearchParams<{
      service: string;
      number: string;
      operator: string;
      amount: string;
      planDesc: string;
      validity: string;
      data: string;
    }>();

  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

  const cashback = Math.floor(Number(amount) * 0.02);
  const finalAmount = Number(amount);

  const handlePay = () => {
    if (!selectedMethod) return;
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    router.replace({
      pathname: "/recharge/processing",
      params: {
        service: service ?? "mobile",
        number: number ?? "",
        operator: operator ?? "Airtel",
        amount: amount ?? "0",
        planDesc: planDesc ?? "",
        validity: validity ?? "",
        data: data ?? "",
        cashback: cashback,
        method: selectedMethod,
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
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={22} color={Colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Payment</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.cardGlow} />
          <Text style={styles.summaryLabel}>ORDER SUMMARY</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryLeft}>
              <View style={styles.operatorBadge}>
                <Text style={styles.operatorInitial}>
                  {(operator ?? "A")[0]}
                </Text>
              </View>
              <View>
                <Text style={styles.operatorName}>{operator} Prepaid</Text>
                <Text style={styles.mobileNumber}>+91 {number}</Text>
              </View>
            </View>
          </View>

          {validity || data ? (
            <View style={styles.planDetails}>
              {data && (
                <View style={styles.planDetail}>
                  <Feather name="database" size={13} color={Colors.accent} />
                  <Text style={styles.planDetailText}>{data}</Text>
                </View>
              )}
              {validity && (
                <View style={styles.planDetail}>
                  <Feather name="clock" size={13} color={Colors.warning} />
                  <Text style={styles.planDetailText}>{validity} validity</Text>
                </View>
              )}
              {planDesc && (
                <View style={styles.planDetail}>
                  <Feather name="info" size={13} color={Colors.textMuted} />
                  <Text style={styles.planDetailText}>{planDesc}</Text>
                </View>
              )}
            </View>
          ) : null}

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Recharge Amount</Text>
            <Text style={styles.priceValue}>₹{amount}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Cashback</Text>
            <Text style={[styles.priceValue, { color: Colors.success }]}>
              -₹{cashback}
            </Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>You Pay</Text>
            <Text style={styles.totalValue}>₹{finalAmount}</Text>
          </View>

          <View style={styles.cashbackBanner}>
            <Feather name="gift" size={14} color={Colors.success} />
            <Text style={styles.cashbackBannerText}>
              ₹{cashback} cashback will be added to your wallet after successful recharge
            </Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          {PAYMENT_METHODS.map((method) => {
            const isSelected = selectedMethod === method.id;
            const isWalletInsufficient =
              method.id === "wallet" && walletBalance < finalAmount;

            return (
              <Pressable
                key={method.id}
                style={[
                  styles.methodCard,
                  isSelected && styles.methodCardSelected,
                  isWalletInsufficient && styles.methodCardDisabled,
                ]}
                onPress={() => {
                  if (!isWalletInsufficient) {
                    setSelectedMethod(method.id);
                    Haptics.selectionAsync();
                  }
                }}
                disabled={isWalletInsufficient}
              >
                <View
                  style={[
                    styles.methodIcon,
                    { backgroundColor: method.color + "22" },
                  ]}
                >
                  <Feather
                    name={method.icon as any}
                    size={20}
                    color={method.color}
                  />
                </View>
                <View style={styles.methodInfo}>
                  <Text style={styles.methodLabel}>{method.label}</Text>
                  {method.id === "wallet" && (
                    <Text
                      style={[
                        styles.methodSub,
                        isWalletInsufficient && { color: Colors.error },
                      ]}
                    >
                      {isWalletInsufficient
                        ? `Insufficient (₹${walletBalance.toFixed(2)} available)`
                        : `₹${walletBalance.toFixed(2)} available`}
                    </Text>
                  )}
                </View>
                <View
                  style={[
                    styles.radioCircle,
                    isSelected && styles.radioCircleActive,
                  ]}
                >
                  {isSelected && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Security Info */}
        <View style={styles.securityRow}>
          <Feather name="lock" size={14} color={Colors.success} />
          <Text style={styles.securityText}>
            Payments secured by 256-bit SSL encryption
          </Text>
        </View>
      </ScrollView>

      {/* Pay Button */}
      <View style={[styles.payBar, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          style={({ pressed }) => [
            styles.payBtn,
            { opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={handlePay}
          disabled={loading}
        >
          <LinearGradient
            colors={["#1B5EED", "#082478"]}
            style={styles.payBtnGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Feather name="lock" size={18} color="#fff" />
            <Text style={styles.payBtnText}>Pay ₹{finalAmount} Securely</Text>
          </LinearGradient>
        </Pressable>
      </View>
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
  summaryCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 24,
    padding: 20,
    gap: 12,
    marginBottom: 20,
    position: "relative",
    overflow: "hidden",
  },
  cardGlow: {
    position: "absolute",
    top: 0,
    left: "20%",
    right: "20%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  summaryLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    color: Colors.textFaint,
    letterSpacing: 1.5,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  operatorBadge: {
    width: 44,
    height: 44,
    backgroundColor: "rgba(27,94,237,0.2)",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  operatorInitial: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 20,
    color: Colors.accent,
  },
  operatorName: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: Colors.text,
  },
  mobileNumber: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  planDetails: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  planDetail: { flexDirection: "row", alignItems: "center", gap: 5 },
  planDetailText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.textSecondary,
  },
  divider: { height: 1, backgroundColor: Colors.border },
  priceRow: { flexDirection: "row", justifyContent: "space-between" },
  priceLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  priceValue: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.text,
  },
  totalRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 2,
  },
  totalLabel: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.text },
  totalValue: { fontFamily: "Sora_800ExtraBold", fontSize: 22, color: Colors.accent },
  cashbackBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: Colors.successBg,
    borderRadius: 12,
    padding: 10,
  },
  cashbackBannerText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.success,
    flex: 1,
    lineHeight: 18,
  },
  section: { paddingHorizontal: 20, gap: 10 },
  sectionTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: Colors.text,
    marginBottom: 4,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
  },
  methodCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: "rgba(27,94,237,0.1)",
  },
  methodCardDisabled: { opacity: 0.5 },
  methodIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  methodInfo: { flex: 1, gap: 2 },
  methodLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },
  methodSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.success,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircleActive: { borderColor: Colors.primary },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
    paddingVertical: 20,
  },
  securityText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
  payBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
    paddingHorizontal: 20,
  },
  payBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    shadowOpacity: 0.6,
    elevation: 12,
  },
  payBtnGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
  },
  payBtnText: { fontFamily: "Sora_700Bold", fontSize: 16, color: "#fff" },
});
