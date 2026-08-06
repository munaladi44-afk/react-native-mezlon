import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Image } from "expo-image";
import { Link, router } from "expo-router";
import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";

type AuthScreenProps = {
  mode: "sign-up" | "sign-in";
};

export function AuthScreen({ mode }: AuthScreenProps) {
  const isSignUp = mode === "sign-up";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isVerificationVisible, setVerificationVisible] = useState(false);
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 40, 0), 460);

  const handleSubmit = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setSubmissionError("Please enter a valid email address.");
      return;
    }

    setSubmissionError(null);
    setEmail(normalizedEmail);

    try {
      await sendVerificationCode(normalizedEmail, isSignUp ? password : undefined);
      setVerificationVisible(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : "Unable to send verification code."
      );
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.scrollContent, { minHeight: "100%" }]}
      >
        <View style={[styles.container, { width: contentWidth }]}>  
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={12}
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <FontAwesome name="chevron-left" size={24} color="#0D132B" />
          </Pressable>

          <View style={styles.header}>
            <Text selectable style={styles.title}>
              {isSignUp ? "Create your account" : "Welcome back"}
            </Text>
            <Text selectable style={styles.subtitle}>
              {isSignUp ? "Start your language journey today ✨" : "Continue your language journey ✨"}
            </Text>
          </View>

          <View style={styles.mascotWrapper}>
            <Image source={images.mascotAuth} contentFit="contain" style={styles.mascotImage} />
          </View>

          <View style={styles.formSection}>
            <InputField label="Email" value={email} onChangeText={setEmail} />
            {isSignUp ? (
              <InputField
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            ) : null}
          </View>

          {submissionError ? (
            <Text selectable style={styles.errorText}>{submissionError}</Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={handleSubmit}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.primaryButtonText}>{isSignUp ? "Sign Up" : "Sign In"}</Text>
          </Pressable>

          <Divider />

          <View style={styles.socialGroup}>
            <SocialButton icon="google" iconColor="#4285F4" label="Continue with Google" disabled />
            <SocialButton icon="facebook" iconColor="#1877F2" label="Continue with Facebook" disabled />
            <SocialButton icon="apple" iconColor="#0D132B" label="Continue with Apple" disabled />
          </View>

          <View style={styles.footer}>
            <Text selectable style={styles.footerText}>
              {isSignUp ? "Already have an account?" : "Don't have an account?"}
            </Text>
            <Link href={isSignUp ? "/sign-in" : "/sign-up"} asChild>
              <Pressable accessibilityRole="link" hitSlop={8}>
                <Text style={styles.footerLink}>{isSignUp ? "Log in" : "Sign up"}</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>

      <VerificationModal
        visible={isVerificationVisible}
        email={email}
        onRequestClose={() => setVerificationVisible(false)}
      />
    </SafeAreaView>
  );
}

function InputField({
  label,
  value,
  onChangeText,
  secureTextEntry = false,
}: {
  label: string;
  value?: string;
  onChangeText?: (value: string) => void;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.inputContainer}>
      <Text selectable style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={label === "Email" ? "alex@gmail.com" : "Enter your password"}
          placeholderTextColor="#9AA2B8"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={label === "Email" ? "email-address" : "default"}
          secureTextEntry={secureTextEntry}
          style={[styles.input, secureTextEntry && styles.secureInputPadding]}
        />
      </View>
    </View>
  );
}

function Divider() {
  return (
    <View style={styles.divider}>
      <View style={styles.dividerLine} />
      <Text selectable style={styles.dividerText}>or continue with</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

function SocialButton({
  icon,
  iconColor,
  label,
  disabled = false,
}: {
  icon: React.ComponentProps<typeof FontAwesome>["name"];
  iconColor: string;
  label: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.socialButton,
        disabled && styles.disabledSocialButton,
        !disabled && pressed && styles.socialButtonPressed,
      ]}
    >
      <FontAwesome name={icon} size={24} color={iconColor} style={styles.socialIcon} />
      <Text style={styles.socialButtonText}>{label}</Text>
    </Pressable>
  );
}

function VerificationModal({ visible, email, onRequestClose }: { visible: boolean; email: string; onRequestClose: () => void }) {
  const [code, setCode] = useState("");
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handleChange = async (value: string) => {
    const nextCode = value.replace(/\D/g, "").slice(0, 6);
    setCode(nextCode);
    setVerificationError(null);

    if (nextCode.length !== 6) {
      return;
    }

    setIsVerifying(true);
    try {
      const result = await verifyCodeWithServer(nextCode, email);
      if (!result.success) {
        throw new Error(result.message || "Invalid verification code");
      }

      await createSession(result.token);
      onRequestClose();
      router.replace("/");
    } catch (error) {
      setVerificationError(
        error instanceof Error
          ? error.message
          : "We couldn't verify that code. Please try again."
      );
      setCode("");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onShow={() => inputRef.current?.focus()}
      onRequestClose={onRequestClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: "padding", default: "height" })}
        style={styles.modalOverlay}
      >
        <Pressable style={styles.backdrop} onPress={onRequestClose} />
        <View style={styles.modalCard}>
          <View style={styles.emailIcon}>
            <FontAwesome name="envelope" size={26} color="#6C4EF5" />
          </View>
          <Text selectable style={styles.modalTitle}>Check your email</Text>
          <Text selectable style={styles.modalBody}>
            We sent a verification code{email ? ` to ${email}` : " to your email"}. Enter it below to continue.
          </Text>
          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={handleChange}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            maxLength={6}
            accessibilityLabel="Six digit verification code"
            editable={!isVerifying}
            style={styles.codeInput}
          />
          <Text selectable style={styles.codeHint}>
            {isVerifying ? "Verifying your code..." : "Enter the 6-digit verification code"}
          </Text>
          {verificationError ? <Text selectable style={styles.codeError}>{verificationError}</Text> : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

async function sendVerificationCode(email: string, password?: string) {
  const response = await fetch("/api/auth/send-code", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Unable to send verification code");
  }
}

async function verifyCodeWithServer(code: string, email: string) {
  const response = await fetch("/api/auth/verify-code", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, code }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    return {
      success: false,
      message: errorBody?.message || "The verification code is invalid or expired.",
    };
  }

  const data = await response.json();
  return { success: true, token: data.token };
}

async function createSession(token?: string) {
  if (!token) {
    throw new Error("Missing authentication token");
  }

  const response = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || "Unable to create authenticated session.");
  }
}

const styles = {
  safeArea: { flex: 1, backgroundColor: "#F7F8FF" },
  scrollContent: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 20, paddingBottom: 26, paddingTop: 20, alignItems: "center" },
  container: { width: "100%" },
  backButton: { alignSelf: "flex-start", marginBottom: 20 },
  header: { marginBottom: 18 },
  title: { color: "#10162F", fontFamily: "Poppins-Bold", fontSize: 32, lineHeight: 40 },
  subtitle: { color: "#5B6D8D", fontFamily: "Poppins-Regular", fontSize: 16, lineHeight: 24, marginTop: 8 },
  mascotWrapper: { alignItems: "center", marginBottom: 20 },
  mascotImage: { width: "100%", aspectRatio: 1.05, maxWidth: 280 },
  formSection: { gap: 16, marginBottom: 20 },
  inputContainer: { backgroundColor: "#FFFFFF", borderRadius: 22, borderWidth: 1, borderColor: "#E7E9EE", paddingHorizontal: 18, paddingVertical: 16 },
  inputLabel: { color: "#7B8DA9", fontFamily: "Poppins-Regular", fontSize: 13, lineHeight: 18, marginBottom: 8 },
  inputRow: { position: "relative" },
  input: { color: "#10162F", fontFamily: "Poppins-Regular", fontSize: 17, minHeight: 48, padding: 0, paddingRight: 42 },
  secureInputPadding: { paddingRight: 42 },
  eyeIcon: { position: "absolute", right: 16, top: 18 },
  primaryButton: { alignItems: "center", backgroundColor: "#6C4EF5", borderRadius: 20, height: 64, justifyContent: "center", marginTop: 20 },
  buttonPressed: { opacity: 0.9 },
  primaryButtonText: { color: "#FFFFFF", fontFamily: "Poppins-SemiBold", fontSize: 18, lineHeight: 24 },
  divider: { alignItems: "center", flexDirection: "row", gap: 14, marginVertical: 26 },
  dividerLine: { backgroundColor: "#E7E9EE", flex: 1, height: 1 },
  dividerText: { color: "#7B8DA9", fontFamily: "Poppins-Regular", fontSize: 14 },
  socialGroup: { gap: 13, width: "100%", marginBottom: 22 },
  socialButton: { alignItems: "center", backgroundColor: "#FFFFFF", borderColor: "#E7E9EE", borderRadius: 18, borderWidth: 1, flexDirection: "row", height: 64, justifyContent: "center", paddingHorizontal: 20 },
  errorText: { color: "#D14343", fontFamily: "Poppins-Regular", fontSize: 14, lineHeight: 20, marginBottom: 12 },
  disabledSocialButton: { opacity: 0.72 },
  socialButtonPressed: { backgroundColor: "#F6F7FB" },
  socialIcon: { position: "absolute", left: 20 },
  socialButtonText: { color: "#10162F", fontFamily: "Poppins-Medium", fontSize: 16 },
  footer: { alignItems: "center", flexDirection: "row", justifyContent: "center", marginTop: 12, flexWrap: "wrap" },
  footerText: { color: "#7B8DA9", fontFamily: "Poppins-Regular", fontSize: 15 },
  footerLink: { marginLeft: 6, color: "#6C4EF5", fontFamily: "Poppins-SemiBold", fontSize: 15 },
  modalOverlay: { flex: 1, justifyContent: "center", padding: 24 },
  backdrop: { backgroundColor: "rgba(13, 19, 43, 0.45)", bottom: 0, left: 0, position: "absolute", right: 0, top: 0 },
  modalCard: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 28, padding: 28 },
  emailIcon: { alignItems: "center", backgroundColor: "#F0EDFF", borderRadius: 28, height: 56, justifyContent: "center", width: 56 },
  modalTitle: { color: "#0D132B", fontFamily: "Poppins-Bold", fontSize: 25, lineHeight: 32, marginTop: 16 },
  modalBody: { color: "#68738C", fontFamily: "Poppins-Regular", fontSize: 15, lineHeight: 23, marginTop: 9, textAlign: "center" },
  codeInput: { color: "#0D132B", fontFamily: "Poppins-SemiBold", fontSize: 28, letterSpacing: 13, marginTop: 25, paddingHorizontal: 14, textAlign: "center", width: "100%" },
  codeHint: { color: "#68738C", fontFamily: "Poppins-Regular", fontSize: 13, marginTop: 7 },
  codeError: { color: "#D14343", fontFamily: "Poppins-Medium", fontSize: 13, marginTop: 9, textAlign: "center" },
} as const;
