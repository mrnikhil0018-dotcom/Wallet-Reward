import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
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

const OPERATOR_LOGOS: Record<string, string> = {
  Airtel: "📱",
  Jio: "📡",
  Vi: "📲",
  BSNL: "📶",
  DTH: "📺",
  Electricity: "💡",
};

const QUICK_SERVICES = [
  { id: "mobile", label: "Mobile", icon: "phone", color: "#1B5EED" },
  { id: "dth", label: "DTH", icon: "tv", color: "#7C3AED" },
  { id: "electricity", label: "Electric", icon: "zap", color: "#F59E0B" },
  { id: "broadband", label: "Broadband", icon: "wifi", color: "#10B981" },
  { id: "gas", label: "Gas", icon: "thermometer", color: "#EF4444" },
  { id: "water", label: "Water", icon: "droplet", color: "#06B6D4" },
];

const OFFERS = [
  {
    id: "1",
    title: "Flat ₹20 Cashback",
    sub: "On ₹299+ Airtel recharge",
    color: ["#1B5EED", "#082478"] as const,
    badge: "HOT",
  },
  {
    id: "2",
    title: "10% Extra",
    sub: "On first Jio recharge",
    color: ["#7C3AED", "#4C1D95"] as const,
    badge: "NEW",
  },
  {
    id: "3",
    title: "₹15 Cashback",
    sub: "On Vi prepaid plans",
    color: ["#0C1A3B", "#1B5EED"] as const,
    badge: "OFFER",
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user, walletBalance, transactions } = useApp();
  const [activeCategory, setActiveCategory] = useState("mobile");

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 70;

  const recentTx = transactions.slice(0, 5);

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
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.userName}>{user?.name ?? "Welcome!"}</Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable
              style={styles.notifBtn}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <Feather name="bell" size={20} color={Colors.text} />
              <View style={styles.notifDot} />
            </Pressable>
            <LinearGradient
              colors={["#1B5EED", "#082478"]}
              style={styles.avatarBox}
            >
              <Text style={styles.avatarText}>
                {user?.name?.[0] ?? "B"}
              </Text>
            </LinearGradient>
          </View>
        </View>

        {/* Wallet Card */}
        <View style={styles.walletCardWrap}>
          <LinearGradient
            colors={["#1B5EED", "#082478"]}
            style={styles.walletCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.walletGlow} />
            <View style={styles.walletTop}>
              <View>
                <Text style={styles.walletLabel}>BillEase Wallet</Text>
                <Text style={styles.walletBalance}>
                  ₹{walletBalance.toFixed(2)}
                </Text>
              </View>
              <View style={styles.walletIconBox}>
                <MaterialCommunityIcons
                  name="lightning-bolt"
                  size={28}
                  color="rgba(255,255,255,0.9)"
                />
              </View>
            </View>
            <View style={styles.walletActions}>
              <Pressable
                style={styles.walletAction}
                onPress={() => router.push("/(tabs)/wallet")}
              >
                <Feather name="plus-circle" size={16} color="#fff" />
                <Text style={styles.walletActionText}>Add Money</Text>
              </Pressable>
              <View style={styles.walletDivider} />
              <Pressable
                style={styles.walletAction}
                onPress={() => router.push("/history")}
              >
                <Feather name="clock" size={16} color="#fff" />
                <Text style={styles.walletActionText}>History</Text>
              </Pressable>
              <View style={styles.walletDivider} />
              <Pressable
                style={styles.walletAction}
                onPress={() => router.push("/(tabs)/wallet")}
              >
                <Feather name="send" size={16} color="#fff" />
                <Text style={styles.walletActionText}>Withdraw</Text>
              </Pressable>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Services</Text>
          <View style={styles.servicesGrid}>
            {QUICK_SERVICES.map((svc) => (
              <Pressable
                key={svc.id}
                style={({ pressed }) => [
                  styles.serviceItem,
                  { opacity: pressed ? 0.75 : 1 },
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push("/(tabs)/recharge");
                }}
              >
                <View
                  style={[
                    styles.serviceIcon,
                    { backgroundColor: svc.color + "22" },
                  ]}
                >
                  <Feather
                    name={svc.icon as any}
                    size={22}
                    color={svc.color}
                  />
                </View>
                <Text style={styles.serviceLabel}>{svc.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Offers Banner */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Hot Offers</Text>
            <Text style={styles.seeAll}>See all</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 4 }}
          >
            {OFFERS.map((offer) => (
              <Pressable
                key={offer.id}
                style={({ pressed }) => [
                  styles.offerCard,
                  { opacity: pressed ? 0.85 : 1 },
                ]}
                onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
              >
                <LinearGradient
                  colors={offer.color}
                  style={styles.offerGrad}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.offerBadge}>
                    <Text style={styles.offerBadgeText}>{offer.badge}</Text>
                  </View>
                  <Text style={styles.offerTitle}>{offer.title}</Text>
                  <Text style={styles.offerSub}>{offer.sub}</Text>
                  <View style={styles.claimBtn}>
                    <Text style={styles.claimText}>Claim Now</Text>
                  </View>
                </LinearGradient>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <Pressable onPress={() => router.push("/history")}>
              <Text style={styles.seeAll}>View all</Text>
            </Pressable>
          </View>
          {recentTx.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="clock" size={40} color={Colors.textFaint} />
              <Text style={styles.emptyTitle}>No transactions yet</Text>
              <Text style={styles.emptyText}>
                Your recharge & cashback history will appear here
              </Text>
            </View>
          ) : (
            recentTx.map((tx) => (
              <View key={tx.id} style={styles.txRow}>
                <View
                  style={[
                    styles.txIcon,
                    {
                      backgroundColor:
                        tx.type === "cashback"
                          ? Colors.successBg
                          : tx.type === "withdrawal"
                          ? Colors.errorBg
                          : Colors.accentFaint,
                    },
                  ]}
                >
                  <Feather
                    name={
                      tx.type === "cashback"
                        ? "trending-up"
                        : tx.type === "withdrawal"
                        ? "send"
                        : tx.type === "checkin"
                        ? "check-circle"
                        : "smartphone"
                    }
                    size={18}
                    color={
                      tx.type === "cashback"
                        ? Colors.success
                        : tx.type === "withdrawal"
                        ? Colors.error
                        : Colors.accent
                    }
                  />
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txDesc}>{tx.description}</Text>
                  <Text style={styles.txDate}>
                    {new Date(tx.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.txAmount,
                    {
                      color:
                        tx.type === "withdrawal"
                          ? Colors.error
                          : Colors.success,
                    },
                  ]}
                >
                  {tx.type === "withdrawal" ? "-" : "+"}₹{tx.amount}
                </Text>
              </View>
            ))
          )}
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
  greeting: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  userName: {
    fontFamily: "Sora_700Bold",
    fontSize: 20,
    color: Colors.text,
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  notifBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  avatarBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: "#fff",
  },
  walletCardWrap: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  walletCard: {
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    shadowOpacity: 0.5,
    elevation: 12,
  },
  walletGlow: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  walletTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  walletLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 4,
  },
  walletBalance: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 36,
    color: "#fff",
    letterSpacing: -1,
  },
  walletIconBox: {
    width: 52,
    height: 52,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  walletActions: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 14,
    overflow: "hidden",
  },
  walletAction: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 11,
  },
  walletActionText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: "#fff",
  },
  walletDivider: {
    width: 1,
    height: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: Colors.text,
    marginBottom: 14,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  seeAll: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.accent,
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  serviceItem: {
    width: "30%",
    alignItems: "center",
    gap: 8,
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  serviceLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    color: Colors.textSecondary,
  },
  offerCard: {
    width: 200,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowOpacity: 0.3,
    elevation: 6,
  },
  offerGrad: {
    padding: 20,
    gap: 4,
    minHeight: 130,
  },
  offerBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },
  offerBadgeText: {
    fontFamily: "Sora_700Bold",
    fontSize: 9,
    color: "#fff",
    letterSpacing: 0.5,
  },
  offerTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 18,
    color: "#fff",
  },
  offerSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "rgba(255,255,255,0.75)",
    marginBottom: 10,
  },
  claimBtn: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  claimText: {
    fontFamily: "Sora_700Bold",
    fontSize: 11,
    color: "#fff",
  },
  emptyState: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 32,
    backgroundColor: Colors.backgroundCard,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTitle: {
    fontFamily: "Sora_600SemiBold",
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  txInfo: {
    flex: 1,
    gap: 2,
  },
  txDesc: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.text,
  },
  txDate: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  txAmount: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
  },
});
