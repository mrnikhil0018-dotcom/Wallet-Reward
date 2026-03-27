import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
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
import { Transaction, useApp } from "@/context/AppContext";

const FILTERS = ["All", "Recharge", "Cashback", "Withdrawal"];

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const { transactions } = useApp();
  const [filter, setFilter] = useState("All");

  const filtered = transactions.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Recharge") return t.type === "recharge";
    if (filter === "Cashback") return t.type === "cashback" || t.type === "checkin" || t.type === "referral";
    if (filter === "Withdrawal") return t.type === "withdrawal";
    return true;
  });

  const getIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "recharge": return "smartphone";
      case "cashback": return "trending-up";
      case "withdrawal": return "send";
      case "checkin": return "check-circle";
      case "referral": return "users";
      default: return "activity";
    }
  };

  const getColor = (type: Transaction["type"]) => {
    switch (type) {
      case "recharge": return Colors.accent;
      case "cashback": case "checkin": case "referral": return Colors.success;
      case "withdrawal": return Colors.error;
      default: return Colors.textMuted;
    }
  };

  const getBg = (type: Transaction["type"]) => {
    switch (type) {
      case "recharge": return Colors.accentFaint;
      case "cashback": case "checkin": case "referral": return Colors.successBg;
      case "withdrawal": return Colors.errorBg;
      default: return Colors.backgroundCard;
    }
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={styles.txCard}>
      <View style={[styles.txIcon, { backgroundColor: getBg(item.type) }]}>
        <Feather name={getIcon(item.type) as any} size={20} color={getColor(item.type)} />
      </View>
      <View style={styles.txBody}>
        <Text style={styles.txDesc}>{item.description}</Text>
        <Text style={styles.txDate}>
          {new Date(item.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
      <View style={styles.txRight}>
        <Text style={[styles.txAmount, { color: getColor(item.type) }]}>
          {item.type === "withdrawal" ? "-" : "+"}₹{item.amount}
        </Text>
        <View
          style={[
            styles.statusChip,
            {
              backgroundColor:
                item.status === "success"
                  ? Colors.successBg
                  : item.status === "pending"
                  ? Colors.warningBg
                  : Colors.errorBg,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  item.status === "success"
                    ? Colors.success
                    : item.status === "pending"
                    ? Colors.warning
                    : Colors.error,
              },
            ]}
          >
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={!!filtered.length}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.header}>
              <Pressable onPress={() => router.back()} style={styles.backBtn}>
                <Feather name="arrow-left" size={22} color={Colors.text} />
              </Pressable>
              <Text style={styles.headerTitle}>Transaction History</Text>
              <View style={{ width: 40 }} />
            </View>

            {/* Summary */}
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryVal}>
                  {transactions.length}
                </Text>
                <Text style={styles.summaryLabel}>Total</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryVal, { color: Colors.success }]}>
                  ₹{transactions
                    .filter((t) => t.type !== "withdrawal")
                    .reduce((s, t) => s + t.amount, 0)}
                </Text>
                <Text style={styles.summaryLabel}>Earned</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryVal, { color: Colors.error }]}>
                  ₹{transactions
                    .filter((t) => t.type === "withdrawal")
                    .reduce((s, t) => s + t.amount, 0)}
                </Text>
                <Text style={styles.summaryLabel}>Spent</Text>
              </View>
            </View>

            {/* Filters */}
            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <Pressable
                  key={f}
                  style={[
                    styles.filterChip,
                    filter === f && styles.filterChipActive,
                  ]}
                  onPress={() => setFilter(f)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === f && styles.filterTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={44} color={Colors.textFaint} />
            <Text style={styles.emptyTitle}>No transactions found</Text>
            <Text style={styles.emptyText}>
              {filter !== "All"
                ? `No ${filter.toLowerCase()} transactions yet`
                : "Start recharging to see your history here"}
            </Text>
          </View>
        }
      />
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
  headerTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 18,
    color: Colors.text,
  },
  summaryRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
    gap: 3,
    alignItems: "center",
  },
  summaryVal: {
    fontFamily: "Sora_700Bold",
    fontSize: 18,
    color: Colors.text,
  },
  summaryLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 8,
    flexWrap: "wrap",
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
  },
  filterChipActive: {
    backgroundColor: "rgba(27,94,237,0.2)",
    borderColor: Colors.primary,
  },
  filterText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  filterTextActive: { color: Colors.accent },
  txCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  txIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  txBody: { flex: 1, gap: 3 },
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
  txRight: { alignItems: "flex-end", gap: 5 },
  txAmount: { fontFamily: "Sora_700Bold", fontSize: 15 },
  statusChip: {
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statusText: {
    fontFamily: "Inter_700Bold",
    fontSize: 9,
    letterSpacing: 0.5,
  },
  emptyState: {
    alignItems: "center",
    gap: 10,
    paddingTop: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontFamily: "Sora_600SemiBold",
    fontSize: 16,
    color: Colors.textSecondary,
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
});
