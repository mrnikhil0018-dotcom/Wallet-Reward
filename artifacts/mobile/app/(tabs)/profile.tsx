import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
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
import { useApp } from "@/context/AppContext";

interface MenuItem {
  id: string;
  icon: string;
  label: string;
  sub?: string;
  route?: string;
  action?: () => void;
  color?: string;
  badge?: string;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 84 : insets.bottom + 70;

  const { user, walletBalance, totalCashback, logout, updateUser } = useApp();
  const [editModal, setEditModal] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? "");
  const [editEmail, setEditEmail] = useState(user?.email ?? "");

  const handleSave = async () => {
    await updateUser({ name: editName, email: editEmail });
    setEditModal(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const menuItems: MenuItem[][] = [
    [
      {
        id: "history",
        icon: "clock",
        label: "Transaction History",
        sub: "View all recharges and cashback",
        route: "/history",
        color: Colors.accent,
      },
      {
        id: "wallet",
        icon: "credit-card",
        label: "Wallet & Payments",
        sub: `₹${walletBalance.toFixed(2)} available`,
        route: "/(tabs)/wallet",
        color: "#10B981",
      },
    ],
    [
      {
        id: "help",
        icon: "help-circle",
        label: "Help Center",
        sub: "FAQs and support",
        route: "/legal/help-center",
        color: "#7C3AED",
      },
      {
        id: "contact",
        icon: "mail",
        label: "Contact Us",
        sub: "24/7 customer support",
        route: "/legal/contact",
        color: Colors.warning,
      },
      {
        id: "report",
        icon: "alert-triangle",
        label: "Report Issue",
        sub: "Report a problem",
        route: "/legal/report",
        color: Colors.error,
      },
    ],
    [
      {
        id: "terms",
        icon: "file-text",
        label: "Terms of Service",
        route: "/legal/terms",
        color: Colors.textMuted,
      },
      {
        id: "privacy",
        icon: "lock",
        label: "Privacy Policy",
        route: "/legal/privacy",
        color: Colors.textMuted,
      },
      {
        id: "refund",
        icon: "refresh-ccw",
        label: "Refund Policy",
        route: "/legal/refund",
        color: Colors.textMuted,
      },
      {
        id: "about",
        icon: "info",
        label: "About BillEase",
        route: "/legal/about",
        color: Colors.textMuted,
      },
    ],
  ];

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
          <Text style={styles.headerTitle}>Profile</Text>
          <Pressable
            style={styles.editHeaderBtn}
            onPress={() => setEditModal(true)}
          >
            <Feather name="edit-2" size={16} color={Colors.accent} />
          </Pressable>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCardWrap}>
          <LinearGradient
            colors={["#0C1A3B", "#1B5EED22"]}
            style={styles.profileCard}
          >
            <LinearGradient
              colors={["#1B5EED", "#082478"]}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {user?.name?.[0]?.toUpperCase() ?? "B"}
              </Text>
            </LinearGradient>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user?.name ?? "BillEase User"}</Text>
              {user?.email && (
                <Text style={styles.profileEmail}>{user.email}</Text>
              )}
              <Text style={styles.profilePhone}>+91 {user?.phone}</Text>
            </View>

            <View style={styles.profileStats}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>₹{totalCashback}</Text>
                <Text style={styles.profileStatLabel}>Total Cashback</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>₹{walletBalance.toFixed(0)}</Text>
                <Text style={styles.profileStatLabel}>Wallet</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatVal}>{user?.checkInStreak ?? 0}</Text>
                <Text style={styles.profileStatLabel}>Streak</Text>
              </View>
            </View>

            {/* Referral Code */}
            <View style={styles.referralRow}>
              <Feather name="users" size={14} color={Colors.accent} />
              <Text style={styles.referralLabel}>Referral Code:</Text>
              <Text style={styles.referralCode}>{user?.referralCode ?? "BE123456"}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Menu Sections */}
        {menuItems.map((group, gi) => (
          <View key={gi} style={styles.menuGroup}>
            {group.map((item, idx) => (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.menuItem,
                  idx < group.length - 1 && styles.menuItemBorder,
                  { opacity: pressed ? 0.75 : 1 },
                ]}
                onPress={() => {
                  Haptics.selectionAsync();
                  if (item.route) {
                    router.push(item.route as any);
                  } else if (item.action) {
                    item.action();
                  }
                }}
              >
                <View
                  style={[
                    styles.menuIcon,
                    { backgroundColor: (item.color ?? Colors.accent) + "22" },
                  ]}
                >
                  <Feather
                    name={item.icon as any}
                    size={18}
                    color={item.color ?? Colors.accent}
                  />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.sub && (
                    <Text style={styles.menuSub}>{item.sub}</Text>
                  )}
                </View>
                {item.badge && (
                  <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{item.badge}</Text>
                  </View>
                )}
                <Feather
                  name="chevron-right"
                  size={16}
                  color={Colors.textFaint}
                />
              </Pressable>
            ))}
          </View>
        ))}

        {/* App Version */}
        <View style={styles.versionRow}>
          <LinearGradient
            colors={["#1B5EED", "#082478"]}
            style={styles.appIcon}
          >
            <Text style={{ fontSize: 16 }}>⚡</Text>
          </LinearGradient>
          <View>
            <Text style={styles.appName}>BillEase</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
        </View>

        {/* Logout */}
        <Pressable
          style={({ pressed }) => [
            styles.logoutBtn,
            { opacity: pressed ? 0.75 : 1 },
          ]}
          onPress={handleLogout}
        >
          <Feather name="log-out" size={18} color={Colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={editModal}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalSheet, { paddingBottom: insets.bottom + 16 }]}
          >
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Edit Profile</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>FULL NAME</Text>
              <TextInput
                style={styles.modalInput}
                value={editName}
                onChangeText={setEditName}
                placeholder="Your name"
                placeholderTextColor={Colors.textFaint}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>EMAIL (OPTIONAL)</Text>
              <TextInput
                style={styles.modalInput}
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder="your@email.com"
                placeholderTextColor={Colors.textFaint}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <Pressable style={styles.saveBtn} onPress={handleSave}>
              <LinearGradient
                colors={["#1B5EED", "#082478"]}
                style={styles.saveBtnGrad}
              >
                <Text style={styles.saveBtnText}>Save Changes</Text>
              </LinearGradient>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              onPress={() => setEditModal(false)}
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
  editHeaderBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.accentFaint,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCardWrap: { paddingHorizontal: 20, marginBottom: 20 },
  profileCard: {
    borderRadius: 24,
    padding: 20,
    gap: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    shadowOpacity: 0.5,
    elevation: 8,
  },
  avatarText: { fontFamily: "Sora_800ExtraBold", fontSize: 30, color: "#fff" },
  profileInfo: { gap: 3 },
  profileName: { fontFamily: "Sora_700Bold", fontSize: 20, color: Colors.text },
  profileEmail: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
  },
  profilePhone: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: Colors.accent,
  },
  profileStats: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.backgroundCard,
    borderRadius: 14,
    padding: 14,
  },
  profileStat: { flex: 1, alignItems: "center", gap: 3 },
  profileStatVal: {
    fontFamily: "Sora_700Bold",
    fontSize: 16,
    color: Colors.text,
  },
  profileStatLabel: {
    fontFamily: "Inter_400Regular",
    fontSize: 10,
    color: Colors.textMuted,
  },
  profileStatDivider: { width: 1, height: 28, backgroundColor: Colors.border },
  referralRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.accentFaint,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  referralLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: Colors.textMuted,
  },
  referralCode: {
    fontFamily: "Sora_700Bold",
    fontSize: 14,
    color: Colors.accent,
  },
  menuGroup: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: { flex: 1, gap: 2 },
  menuLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },
  menuSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  menuBadge: {
    backgroundColor: Colors.errorBg,
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  menuBadgeText: {
    fontFamily: "Inter_700Bold",
    fontSize: 9,
    color: Colors.error,
  },
  versionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  appIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  appName: { fontFamily: "Sora_700Bold", fontSize: 15, color: Colors.text },
  appVersion: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: Colors.errorBg,
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.25)",
    borderRadius: 16,
    marginBottom: 12,
  },
  logoutText: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: Colors.error,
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
    gap: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: "center",
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 20,
    color: Colors.text,
  },
  inputGroup: { gap: 6 },
  inputLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 10,
    color: Colors.textFaint,
    letterSpacing: 1.5,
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
  saveBtn: {
    borderRadius: 13,
    overflow: "hidden",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    shadowOpacity: 0.4,
    elevation: 8,
  },
  saveBtnGrad: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtnText: { fontFamily: "Sora_700Bold", fontSize: 15, color: "#fff" },
  cancelBtn: { alignItems: "center", paddingVertical: 8 },
  cancelText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.textMuted,
  },
});
