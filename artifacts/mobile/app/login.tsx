import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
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

const OPERATORS = ["Airtel", "Jio", "Vi", "BSNL"];

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useApp();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const otpRefs = useRef<Array<TextInput | null>>([]);

  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 1500);
  };

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      setError("Please enter the 6-digit OTP");
      return;
    }
    setError("");
    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimeout(async () => {
      await login(phone);
      setLoading(false);
      router.replace("/(tabs)");
    }, 1500);
  };

  const handleOtpChange = (val: string, idx: number) => {
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpBack = (idx: number) => {
    if (idx > 0 && !otp[idx]) {
      const newOtp = [...otp];
      newOtp[idx - 1] = "";
      setOtp(newOtp);
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <LinearGradient
        colors={["#060D1F", "#0C1A3B", "#060D1F"]}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingBottom: insets.bottom + 32 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoRow}>
            <LinearGradient
              colors={["#1B5EED", "#082478"]}
              style={styles.logoBox}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={{ fontSize: 22 }}>⚡</Text>
            </LinearGradient>
            <Text style={styles.logoText}>
              Bill<Text style={{ color: Colors.accent }}>Ease</Text>
            </Text>
          </View>

          <View style={styles.heroSection}>
            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>INDIA'S MOST TRUSTED RECHARGE APP</Text>
            </View>
            <Text style={styles.heroTitle}>
              Recharge smarter,{"\n"}
              <Text style={styles.heroGreen}>earn cashback!</Text>
            </Text>
            <Text style={styles.heroSub}>Join 1.2 Lakh+ users already saving money</Text>

            <View style={styles.trustRow}>
              {["256-bit SSL", "Instant Cashback", "4.6 Rated"].map((t) => (
                <View key={t} style={styles.trustChip}>
                  <Text style={styles.trustText}>{t}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardGlow} />

            {step === "phone" ? (
              <>
                <Text style={styles.cardTitle}>Login / Sign Up</Text>
                <Text style={styles.cardSub}>Enter your mobile number to continue</Text>

                <View style={styles.phoneRow}>
                  <View style={styles.countryCode}>
                    <Text style={styles.countryText}>+91</Text>
                  </View>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="Mobile number"
                    placeholderTextColor={Colors.textFaint}
                    keyboardType="phone-pad"
                    maxLength={10}
                    value={phone}
                    onChangeText={(t) => {
                      setPhone(t);
                      setError("");
                    }}
                    returnKeyType="done"
                    onSubmitEditing={handleSendOtp}
                  />
                </View>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <Pressable
                  onPress={handleSendOtp}
                  disabled={loading}
                  style={({ pressed }) => [styles.ctaBtn, { opacity: pressed ? 0.85 : 1 }]}
                >
                  <LinearGradient
                    colors={["#1B5EED", "#1040C1"]}
                    style={styles.ctaGrad}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <>
                        <Text style={styles.ctaText}>Send OTP</Text>
                        <Feather name="arrow-right" size={18} color="#fff" />
                      </>
                    )}
                  </LinearGradient>
                </Pressable>

                <Text style={styles.terms}>
                  By continuing, you agree to our{" "}
                  <Text style={{ color: Colors.accent }}>Terms of Service</Text> and{" "}
                  <Text style={{ color: Colors.accent }}>Privacy Policy</Text>
                </Text>
              </>
            ) : (
              <>
                <Pressable
                  onPress={() => setStep("phone")}
                  style={styles.backBtn}
                >
                  <Feather name="arrow-left" size={18} color={Colors.accent} />
                  <Text style={styles.backText}>Change number</Text>
                </Pressable>

                <Text style={styles.cardTitle}>Verify OTP</Text>
                <Text style={styles.cardSub}>
                  Code sent to +91 {phone}
                </Text>

                <View style={styles.otpRow}>
                  {otp.map((digit, idx) => (
                    <TextInput
                      key={idx}
                      ref={(r) => {
                        otpRefs.current[idx] = r;
                      }}
                      style={[
                        styles.otpBox,
                        digit ? styles.otpBoxFilled : null,
                      ]}
                      maxLength={1}
                      keyboardType="number-pad"
                      value={digit}
                      onChangeText={(v) => handleOtpChange(v, idx)}
                      onKeyPress={({ nativeEvent }) => {
                        if (nativeEvent.key === "Backspace") handleOtpBack(idx);
                      }}
                      textAlign="center"
                    />
                  ))}
                </View>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <Text style={styles.resendText}>
                  Didn't receive OTP?{" "}
                  <Text style={{ color: Colors.accent }} onPress={() => {}}>
                    Resend
                  </Text>
                </Text>

                <Pressable
                  onPress={handleVerifyOtp}
                  disabled={loading}
                  style={({ pressed }) => [styles.ctaBtn, { opacity: pressed ? 0.85 : 1 }]}
                >
                  <LinearGradient
                    colors={["#1B5EED", "#1040C1"]}
                    style={styles.ctaGrad}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <>
                        <Text style={styles.ctaText}>Verify & Login</Text>
                        <Feather name="check-circle" size={18} color="#fff" />
                      </>
                    )}
                  </LinearGradient>
                </Pressable>

                <View style={styles.infoBox}>
                  <Feather name="info" size={14} color={Colors.accent} />
                  <Text style={styles.infoText}>
                    Use any 6-digit code for demo (e.g. 123456)
                  </Text>
                </View>
              </>
            )}
          </View>

          <View style={styles.operatorsRow}>
            {OPERATORS.map((op) => (
              <View key={op} style={styles.operatorChip}>
                <Text style={styles.operatorText}>{op}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 24,
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 22,
    color: Colors.text,
  },
  heroSection: {
    marginBottom: 24,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(27,94,237,0.12)",
    borderWidth: 1,
    borderColor: "rgba(27,94,237,0.25)",
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 5,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  badgeText: {
    fontFamily: "Sora_700Bold",
    fontSize: 9,
    color: Colors.accentLight,
    letterSpacing: 0.8,
  },
  heroTitle: {
    fontFamily: "Sora_800ExtraBold",
    fontSize: 28,
    color: Colors.text,
    letterSpacing: -0.5,
    lineHeight: 36,
    marginBottom: 6,
  },
  heroGreen: {
    color: Colors.accent,
  },
  heroSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 14,
  },
  trustRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  trustChip: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  trustText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    color: Colors.textMuted,
  },
  card: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 24,
    padding: 24,
    position: "relative",
    overflow: "hidden",
    gap: 12,
  },
  cardGlow: {
    position: "absolute",
    top: 0,
    left: "20%",
    right: "20%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  cardTitle: {
    fontFamily: "Sora_700Bold",
    fontSize: 20,
    color: Colors.text,
  },
  cardSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: -4,
  },
  phoneRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  countryCode: {
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  countryText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 14,
    color: Colors.text,
  },
  phoneInput: {
    flex: 1,
    height: 52,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 13,
    paddingHorizontal: 16,
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    color: Colors.text,
  },
  errorText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: Colors.errorLight,
    backgroundColor: Colors.errorBg,
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.25)",
    borderRadius: 10,
    padding: 10,
    textAlign: "center",
  },
  ctaBtn: {
    borderRadius: 13,
    overflow: "hidden",
    marginTop: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    shadowOpacity: 0.4,
    elevation: 8,
  },
  ctaGrad: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  ctaText: {
    fontFamily: "Sora_700Bold",
    fontSize: 15,
    color: "#fff",
  },
  terms: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: Colors.textFaint,
    textAlign: "center",
    lineHeight: 17,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: -4,
  },
  backText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    color: Colors.accent,
  },
  otpRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  otpBox: {
    width: 46,
    height: 56,
    backgroundColor: Colors.backgroundCardStrong,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 12,
    fontFamily: "Sora_700Bold",
    fontSize: 22,
    color: Colors.text,
  },
  otpBoxFilled: {
    borderColor: Colors.accent,
    backgroundColor: "rgba(96,165,250,0.1)",
  },
  resendText: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: "center",
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.accentFaint,
    borderRadius: 10,
    padding: 10,
  },
  infoText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.accent,
    flex: 1,
  },
  operatorsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 20,
    marginBottom: 8,
  },
  operatorChip: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  operatorText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: Colors.textMuted,
  },
});
