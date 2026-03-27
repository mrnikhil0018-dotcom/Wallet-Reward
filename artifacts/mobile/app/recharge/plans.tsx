import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

interface Plan {
  id: string;
  amount: number;
  validity: string;
  data: string;
  calls: string;
  sms?: string;
  description: string;
  popular?: boolean;
  tag?: string;
}

const PLANS: Plan[] = [
  { id: "1", amount: 199, validity: "28 days", data: "1.5GB/day", calls: "Unlimited", sms: "100/day", description: "Best for daily users", popular: true, tag: "POPULAR" },
  { id: "2", amount: 239, validity: "28 days", data: "2GB/day", calls: "Unlimited", sms: "100/day", description: "More data, same price", tag: "TRENDING" },
  { id: "3", amount: 299, validity: "28 days", data: "2.5GB/day", calls: "Unlimited", sms: "100/day", description: "Premium daily data" },
  { id: "4", amount: 399, validity: "56 days", data: "1.5GB/day", calls: "Unlimited", description: "2-month validity" },
  { id: "5", amount: 599, validity: "84 days", data: "2GB/day", calls: "Unlimited", description: "3-month pack", tag: "VALUE" },
  { id: "6", amount: 99, validity: "28 days", data: "500MB/day", calls: "Unlimited", description: "Budget plan" },
  { id: "7", amount: 155, validity: "24 days", data: "1GB/day", calls: "Unlimited", description: "Short validity plan" },
  { id: "8", amount: 479, validity: "70 days", data: "1.5GB/day", calls: "Unlimited", description: "Long validity deal" },
];

const CATEGORIES = ["All", "Popular", "Long Validity", "Budget"];

export default function PlansScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const { service, number, operator } = useLocalSearchParams<{
    service: string;
    number: string;
    operator: string;
  }>();

  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [category, setCategory] = useState("All");

  const filteredPlans = PLANS.filter((p) => {
    if (category === "Popular") return !!p.popular || p.tag === "TRENDING";
    if (category === "Long Validity") return p.validity.includes("56") || p.validity.includes("84") || p.validity.includes("70");
    if (category === "Budget") return p.amount <= 199;
    return true;
  });

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    Haptics.selectionAsync();
  };

  const handleProceed = () => {
    if (!selectedPlan) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push({
      pathname: "/recharge/payment",
      params: {
        service: service ?? "mobile",
        number: number ?? "",
        operator: operator ?? "Airtel",
        amount: selectedPlan.amount,
        planId: selectedPlan.id,
        planDesc: selectedPlan.description,
        validity: selectedPlan.validity,
        data: selectedPlan.data,
      },
    });
  };

  const renderPlan = ({ item }: { item: Plan }) => {
    const isSelected = selectedPlan?.id === item.id;
    return (
      <Pressable
        style={({ pressed }) => [
          styles.planCard,
          isSelected && styles.planCardSelected,
          { opacity: pressed ? 0.9 : 1 },
        ]}
        onPress={() => handleSelectPlan(item)}
      >
        {item.tag && (
          <View
            style={[
              styles.planTag,
              {
                backgroundColor:
                  item.tag === "POPULAR"
                    ? Colors.primary
                    : item.tag === "TRENDING"
                    ? "#7C3AED"
                    : Colors.success,
              },
            ]}
          >
            <Text style={styles.planTagText}>{item.tag}</Text>
          </View>
        )}

        <View style={styles.planTop}>
          <View style={styles.planAmount}>
            <Text style={styles.planRupee}>₹</Text>
            <Text style={[styles.planAmountText, isSelected && { color: Colors.accent }]}>
              {item.amount}
            </Text>
          </View>
          <View style={[styles.selectCircle, isSelected && styles.selectCircleActive]}>
            {isSelected && <Feather name="check" size={12} color="#fff" />}
          </View>
        </View>

        <Text style={styles.planDesc}>{item.description}</Text>

        <View style={styles.planDetails}>
          <View style={styles.planDetail}>
            <Feather name="database" size={12} color={Colors.accent} />
            <Text style={styles.planDetailText}>{item.data}</Text>
          </View>
          <View style={styles.planDetail}>
            <Feather name="phone" size={12} color={Colors.success} />
            <Text style={styles.planDetailText}>{item.calls}</Text>
          </View>
          <View style={styles.planDetail}>
            <Feather name="clock" size={12} color={Colors.warning} />
            <Text style={styles.planDetailText}>{item.validity}</Text>
          </View>
          {item.sms && (
            <View style={styles.planDetail}>
              <Feather name="message-square" size={12} color={Colors.textMuted} />
              <Text style={styles.planDetailText}>{item.sms}</Text>
            </View>
          )}
        </View>

        {isSelected && (
          <View style={styles.cashbackRow}>
            <Feather name="gift" size={12} color={Colors.success} />
            <Text style={styles.cashbackText}>
              Earn ₹{Math.floor(item.amount * 0.02)} cashback
            </Text>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      <FlatList
        data={filteredPlans}
        keyExtractor={(item) => item.id}
        renderItem={renderPlan}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad + (selectedPlan ? 80 : 0), gap: 12 }}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.header}>
              <Pressable onPress={() => router.back()} style={styles.backBtn}>
                <Feather name="arrow-left" size={22} color={Colors.text} />
              </Pressable>
              <View style={styles.headerInfo}>
                <Text style={styles.headerTitle}>{operator} Plans</Text>
                <Text style={styles.headerNumber}>+91 {number}</Text>
              </View>
              <View style={{ width: 40 }} />
            </View>

            {/* Categories */}
            <View style={styles.categoryRow}>
              {CATEGORIES.map((cat) => (
                <Pressable
                  key={cat}
                  style={[
                    styles.categoryChip,
                    category === cat && styles.categoryChipActive,
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      category === cat && styles.categoryTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        }
      />

      {/* Sticky Proceed Button */}
      {selectedPlan && (
        <View
          style={[
            styles.proceedBar,
            { paddingBottom: insets.bottom + 16 },
          ]}
        >
          <View style={styles.proceedInfo}>
            <Text style={styles.proceedAmount}>₹{selectedPlan.amount}</Text>
            <Text style={styles.proceedValidity}>{selectedPlan.validity}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.proceedBtn, { opacity: pressed ? 0.85 : 1 }]}
            onPress={handleProceed}
          >
            <LinearGradient
              colors={["#1B5EED", "#082478"]}
              style={styles.proceedBtnGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.proceedBtnText}>Recharge Now</Text>
              <Feather name="arrow-right" size={18} color="#fff" />
            </LinearGradient>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  headerInfo: { flex: 1, alignItems: "center", gap: 2 },
  headerTitle: { fontFamily: "Sora_700Bold", fontSize: 18, color: Colors.text },
  headerNumber: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
  categoryRow: { flexDirection: "row", gap: 8, marginBottom: 16, flexWrap: "wrap" },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
  },
  categoryChipActive: {
    backgroundColor: "rgba(27,94,237,0.2)",
    borderColor: Colors.primary,
  },
  categoryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  categoryTextActive: { color: Colors.accent },
  planCard: {
    flex: 1,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 14,
    gap: 10,
    position: "relative",
    overflow: "hidden",
  },
  planCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: "rgba(27,94,237,0.1)",
  },
  planTag: {
    position: "absolute",
    top: 10,
    right: 10,
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  planTagText: {
    fontFamily: "Inter_700Bold",
    fontSize: 8,
    color: "#fff",
    letterSpacing: 0.5,
  },
  planTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  planAmount: { flexDirection: "row", alignItems: "flex-start" },
  planRupee: {
    fontFamily: "Sora_700Bold",
    fontSize: 14,
    color: Colors.text,
    marginTop: 4,
  },
  planAmountText: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 28,
    color: Colors.text,
    lineHeight: 32,
  },
  selectCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  selectCircleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  planDesc: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
    lineHeight: 16,
  },
  planDetails: { gap: 5 },
  planDetail: { flexDirection: "row", alignItems: "center", gap: 5 },
  planDetailText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    color: Colors.textSecondary,
  },
  cashbackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.successBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cashbackText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    color: Colors.success,
  },
  proceedBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  proceedInfo: { gap: 2 },
  proceedAmount: {
    fontFamily: "Sora_700Bold",
    fontSize: 20,
    color: Colors.text,
  },
  proceedValidity: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  proceedBtn: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    shadowOpacity: 0.5,
    elevation: 8,
  },
  proceedBtnGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
  },
  proceedBtnText: { fontFamily: "Sora_700Bold", fontSize: 15, color: "#fff" },
});
