import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { Transaction, useApp } from "@/context/AppContext";

const ADD_AMOUNTS = [100, 200, 500, 1000, 2000];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 70;

  const { walletBalance, transactions, addCashback, withdrawWallet } = useApp();
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [withdrawModalVisible, setWithdrawModalVisible] = useState(false);
  const [amount, setAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddMoney = async () => {
    if (!amount || Number(amount) < 10) {
      Alert.alert("Invalid Amount", "Minimum add amount is ₹10");
      return;
    }
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(async () => {
      await addCashback(Number(amount), "Added to wallet");
      setLoading(false);
      setAddModalVisible(false);
      setAmount("");
      Alert.alert("Success", `₹${amount} added to your wallet!`);
    }, 1500);
  };

  const handleWithdraw = async () => {
    if (!amount || Number(amount) < 10) {
      Alert.alert("Invalid Amount", "Minimum withdrawal amount is ₹10");
      return;
    }
    if (!upiId) {
      Alert.alert("UPI Required", "Please enter your UPI ID");
      return;
    }
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(async () => {
      const success = await withdrawWallet(Number(amount));
      setLoading(false);
      setWithdrawModalVisible(false);
      setAmount("");
      setUpiId("");
      if (success) {
        Alert.alert("Withdrawal Initiated", `₹${amount} will be credited to ${upiId} within 24 hours.`);
      } else {
        Alert.alert("Insufficient Balance", "You don't have enough balance.");
      }
    }, 1500);
  };

  const walletTx = transactions.filter(
    (t) => t.type === "cashback" || t.type === "withdrawal"
  );

  const renderTx = ({ item }: { item: Transaction }) => (
    <View style={styles.txRow}>
      <View
        style={[
          styles.txIcon,
          {
            backgroundColor:
              item.type === "withdrawal" ? Colors.errorBg : Colors.successBg,
          },
        ]}
      >
        <Feather
          name={item.type === "withdrawal" ? "send" : "trending-up"}
          size={18}
          color={item.type === "withdrawal" ? Colors.error : Colors.success}
        />
      </View>
      <View style={styles.txInfo}>
        <Text style={styles.txDesc}>{item.description}</Text>
        <Text style={styles.txDate}>
          {new Date(item.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </Text>
      </View>
      <View style={styles.txRight}>
        <Text
          style={[
            styles.txAmount,
            { color: item.type === "withdrawal" ? Colors.error : Colors.success },
          ]}
        >
          {item.type === "withdrawal" ? "-" : "+"}₹{item.amount}
        </Text>
        <View
          style={[
            styles.statusChip,
            {
              backgroundColor:
                item.status === "success" ? Colors.successBg : Colors.warningBg,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  item.status === "success" ? Colors.success : Colors.warning,
              },
            ]}
          >
            {item.status}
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
        data={walletTx}
        keyExtractor={(item) => item.id}
        renderItem={renderTx}
        scrollEnabled={!!walletTx.length}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>My Wallet</Text>
              <View style={styles.secureBadge}>
                <Feather name="shield" size={12} color={Colors.success} />
                <Text style={styles.secureText}>Secured</Text>
              </View>
            </View>

            {/* Balance Card */}
            <View style={styles.balanceCardWrap}>
              <LinearGradient
                colors={["#1B5EED", "#082478"]}
                style={styles.balanceCard}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.balanceGlow} />
                <Text style={styles.balanceLabel}>Available Balance</Text>
                <Text style={styles.balanceAmount}>
                  ₹{walletBalance.toFixed(2)}
                </Text>

                <View style={styles.cardActions}>
                  <Pressable
                    style={styles.cardAction}
                    onPress={() => {
                      setAddModalVisible(true);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <View style={styles.cardActionIcon}>
                      <Feather name="plus" size={18} color="#fff" />
                    </View>
                    <Text style={styles.cardActionText}>Add Money</Text>
                  </Pressable>

                  <Pressable
                    style={styles.cardAction}
                    onPress={() => {
                      setWithdrawModalVisible(true);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <View style={styles.cardActionIcon}>
                      <Feather name="send" size={18} color="#fff" />
                    </View>
                    <Text style={styles.cardActionText}>Withdraw</Text>
                  </Pressable>

                  <View style={styles.cardAction}>
                    <View style={styles.cardActionIcon}>
                      <Feather name="refresh-cw" size={18} color="#fff" />
                    </View>
                    <Text style={styles.cardActionText}>Transfer</Text>
                  </View>
                </View>
              </LinearGradient>
            </View>

            {/* Quick Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Total Earned</Text>
                <Text style={styles.statValue}>
                  ₹{transactions.filter((t) => t.type === "cashback").reduce((s, t) => s + t.amount, 0)}
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Total Spent</Text>
                <Text style={[styles.statValue, { color: Colors.error }]}>
                  ₹{transactions.filter((t) => t.type === "withdrawal").reduce((s, t) => s + t.amount, 0)}
                </Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Transactions</Text>
                <Text style={styles.statValue}>{transactions.length}</Text>
              </View>
            </View>

            {/* UPI Info */}
            <View style={styles.upiCard}>
              <Feather name="info" size={14} color={Colors.accent} />
              <Text style={styles.upiText}>
                Add your UPI ID in Profile to enable instant withdrawals
              </Text>
            </View>

            <View style={styles.txHeader}>
              <Text style={styles.txHeaderTitle}>Wallet Transactions</Text>
              <Text style={styles.txCount}>{walletTx.length} entries</Text>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={40} color={Colors.textFaint} />
            <Text style={styles.emptyTitle}>No wallet activity</Text>
            <Text style={styles.emptyText}>
              Recharge to earn cashback in your wallet
            </Text>
          </View>
        }
      />

      {/* Add Money Modal */}
      <Modal
        visible={addModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Add Money</Text>

            <View style={styles.amountRow}>
              {ADD_AMOUNTS.map((a) => (
                <Pressable
                  key={a}
                  style={[
                    styles.amountChip,
                    amount === String(a) && styles.amountChipActive,
                  ]}
                  onPress={() => setAmount(String(a))}
                >
                  <Text
                    style={[
                      styles.amountChipText,
                      amount === String(a) && { color: Colors.accent },
                    ]}
                  >
                    ₹{a}
                  </Text>
                </Pressable>
              ))}
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Or enter custom amount"
              placeholderTextColor={Colors.textFaint}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <Pressable
              style={styles.modalBtn}
              onPress={handleAddMoney}
              disabled={loading}
            >
              <LinearGradient
                colors={["#1B5EED", "#082478"]}
                style={styles.modalBtnGrad}
              >
                <Text style={styles.modalBtnText}>
                  {loading ? "Processing..." : "Add to Wallet"}
                </Text>
              </LinearGradient>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              onPress={() => setAddModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Withdraw Modal */}
      <Modal
        visible={withdrawModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setWithdrawModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Withdraw to UPI</Text>
            <Text style={styles.modalSub}>Balance: ₹{walletBalance.toFixed(2)}</Text>

            <TextInput
              style={styles.modalInput}
              placeholder="Enter amount (min ₹10)"
              placeholderTextColor={Colors.textFaint}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Your UPI ID (e.g. name@upi)"
              placeholderTextColor={Colors.textFaint}
              keyboardType="email-address"
              autoCapitalize="none"
              value={upiId}
              onChangeText={setUpiId}
            />

            <Pressable
              style={styles.modalBtn}
              onPress={handleWithdraw}
              disabled={loading}
            >
              <LinearGradient
                colors={["#1B5EED", "#082478"]}
                style={styles.modalBtnGrad}
              >
                <Text style={styles.modalBtnText}>
                  {loading ? "Processing..." : "Withdraw"}
                </Text>
              </LinearGradient>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              onPress={() => setWithdrawModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  headerTitle: { fontFamily: "Sora_700Bold", fontSize: 24, color: Colors.text },
  secureBadge: {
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
  secureText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.success,
  },
  balanceCardWrap: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  balanceCard: {
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    shadowOpacity: 0.5,
    elevation: 12,
  },
  balanceGlow: {
    position: "absolute",
    top: -80,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  balanceLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 6,
  },
  balanceAmount: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 42,
    color: "#fff",
    letterSpacing: -1,
    marginBottom: 24,
  },
  cardActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    padding: 16,
  },
  cardAction: { alignItems: "center", gap: 8 },
  cardActionIcon: {
    width: 44,
    height: 44,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardActionText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    color: "rgba(255,255,255,0.85)",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    color: Colors.textMuted,
  },
  statValue: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: Colors.success,
  },
  upiCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 20,
    backgroundColor: Colors.accentFaint,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  upiText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.accent,
    flex: 1,
  },
  txHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  txHeaderTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: Colors.text,
  },
  txCount: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
  },
  txRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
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
  txInfo: { flex: 1, gap: 2 },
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
  txRight: { alignItems: "flex-end", gap: 4 },
  txAmount: { fontFamily: "Sora_700Bold", fontSize: 15 },
  statusChip: {
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statusText: { fontFamily: "Inter_700Bold", fontSize: 9 },
  emptyState: {
    alignItems: "center",
    gap: 8,
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontFamily: "Sora_600SemiBold",
    fontSize: 15,
    color: Colors.textSecondary,
  },
  emptyText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginBottom: 8,
  },
  modalTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 20,
    color: Colors.text,
  },
  modalSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: -6,
  },
  amountRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  amountChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
  },
  amountChipActive: {
    backgroundColor: Colors.accentFaint,
    borderColor: Colors.accent,
  },
  amountChipText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.textMuted,
  },
  modalInput: {
    height: 52,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 13,
    paddingHorizontal: 16,
    fontFamily: "Inter_400Regular",
    fontSize: 15,
    color: Colors.text,
  },
  modalBtn: {
    borderRadius: 13,
    overflow: "hidden",
    marginTop: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    shadowOpacity: 0.4,
    elevation: 8,
  },
  modalBtnGrad: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  modalBtnText: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: "#fff",
  },
  cancelBtn: { alignItems: "center", paddingVertical: 8 },
  cancelText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.textMuted,
  },
});
