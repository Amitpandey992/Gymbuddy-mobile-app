import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "@/context/authContext";
import {
    showErrorToast,
    showSuccessToast,
    showWarningToast,
} from "@/utils/toast";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";

export default function PhoneAuth() {
    const { loginWithPhone } = useAuth();
    const router = useRouter();

    const [phoneNumber, setPhoneNumber] = useState("");
    const [confirm, setConfirm] =
        useState<FirebaseAuthTypes.ConfirmationResult | null>(null);
    const [verificationCode, setVerificationCode] = useState("");
    const [step, setStep] = useState<"phone" | "code">("phone");
    const [loading, setLoading] = useState(false);
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    // Format phone number as user types
    const formatPhoneNumber = (text: string) => {
        const cleaned = text.replace(/\D/g, "");

        if (cleaned.length <= 3) return cleaned;
        if (cleaned.length <= 6)
            return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
        return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(
            6,
            10
        )}`;
    };

    const handlePhoneChange = (text: string) => {
        const formatted = formatPhoneNumber(text);
        setPhoneNumber(formatted);
    };

    const sendVerificationCode = async () => {
        if (!phoneNumber) {
            showWarningToast("Please enter your phone number");
            return;
        }

        const cleanedPhone = phoneNumber.replace(/\D/g, "");

        if (cleanedPhone.length !== 10) {
            showWarningToast("Please enter a valid 10-digit phone number");
            return;
        }

        const fullPhoneNumber = `+91${cleanedPhone}`;

        setLoading(true);
        try {
            const confirmation = await auth().signInWithPhoneNumber(
                fullPhoneNumber
            );

            setConfirm(confirmation);
            setStep("code");

            showSuccessToast(
                "Code Sent",
                "Check your phone for verification code"
            );
        } catch (error: any) {
            console.error("Error code:", error.code);
            console.error("Error message:", error.message);

            let errorMsg = error.message;
            if (error.code === "auth/quota-exceeded") {
                errorMsg =
                    "SMS quota exceeded. Use test numbers or upgrade to Blaze plan.";
            }

            showErrorToast("Failed", error.code);
        } finally {
            setLoading(false);
        }
    };

    const verifyCode = async () => {
        if (!confirm) {
            showErrorToast("Error", "Request a new OTP");
            return;
        }

        if (verificationCode.length !== 6) {
            showWarningToast("Enter a 6-digit OTP");
            return;
        }

        setLoading(true);
        try {
            const userCredential = await confirm.confirm(verificationCode);

            if (!userCredential) {
                throw new Error("Verification failed");
            }
            const idToken = await userCredential.user.getIdToken();

            const response = await loginWithPhone(idToken);

            if (!response.data.user.isProfileComplete) {
                showSuccessToast(
                    "Welcome to Gymbuddy!",
                    "Let's setup your profile"
                );
                router.replace("/onboarding");
            } else {
                showSuccessToast(
                    "Welcome back!",
                    "Phone verification successful"
                );

                router.replace("/(tabs)/discover");
            }
        } catch (error: any) {
            console.error("Code verification error:", error);
            showErrorToast(
                "Verification Failed",
                error.message || "Unable to verify code"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResendCode = async () => {
        setConfirm(null);
        setVerificationCode("");
        setStep("phone");
        showSuccessToast("Ready to Resend", "Enter your phone number again");
    };

    return (
        <View style={styles.container}>
            <View style={styles.gradientBackground}>
                <LinearGradient
                    colors={["#FF6A13", "transparent"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientOverlay}
                />
            </View>

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    contentContainerStyle={styles.contentContainer}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backBtn}
                    >
                        <View style={styles.backButtonInner}>
                            <Ionicons
                                name="arrow-back"
                                size={22}
                                color="#1F2937"
                            />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.centerWrapper}>
                        <View style={styles.header}>
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name="call"
                                    size={32}
                                    color="#FF6A13"
                                />
                            </View>
                            <Text style={styles.title}>
                                {step === "phone"
                                    ? "Phone Verification"
                                    : "Enter Code"}
                            </Text>
                            <Text style={styles.subtitle}>
                                {step === "phone"
                                    ? "We'll send you a verification code"
                                    : `Code sent to ${phoneNumber}`}
                            </Text>
                        </View>

                        {step === "phone" ? (
                            <>
                                {/* Phone Number Input */}
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>
                                        Phone Number
                                    </Text>
                                    <View style={styles.phoneInputContainer}>
                                        <View style={styles.countryCodeWrapper}>
                                            <Text
                                                style={styles.countryCodeText}
                                            >
                                                🇮🇳 +91
                                            </Text>
                                        </View>
                                        <TextInput
                                            style={[
                                                styles.phoneInput,
                                                focusedInput === "phone" &&
                                                    styles.phoneInputFocused,
                                            ]}
                                            placeholder="987 654 3210"
                                            placeholderTextColor="#9CA3AF"
                                            value={phoneNumber}
                                            onChangeText={handlePhoneChange}
                                            keyboardType="phone-pad"
                                            maxLength={12}
                                            onFocus={() =>
                                                setFocusedInput("phone")
                                            }
                                            onBlur={() => setFocusedInput(null)}
                                            returnKeyType="done"
                                            onSubmitEditing={
                                                sendVerificationCode
                                            }
                                        />
                                    </View>
                                </View>

                                <View style={styles.infoBox}>
                                    <Ionicons
                                        name="information-circle-outline"
                                        size={20}
                                        color="#6B7280"
                                    />
                                    <Text style={styles.infoText}>
                                        We'll send you a 6-digit verification
                                        code via SMS
                                    </Text>
                                </View>

                                <Pressable
                                    style={[
                                        styles.mainBtn,
                                        loading && { opacity: 0.7 },
                                    ]}
                                    onPress={sendVerificationCode}
                                    disabled={loading}
                                >
                                    <LinearGradient
                                        colors={["#FF6A13", "#FF8C42"]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.mainBtnGradient}
                                    >
                                        {loading ? (
                                            <ActivityIndicator
                                                color="#fff"
                                                size="small"
                                            />
                                        ) : (
                                            <>
                                                <Text
                                                    style={styles.mainBtnText}
                                                >
                                                    Send Code
                                                </Text>
                                                <Ionicons
                                                    name="arrow-forward"
                                                    size={20}
                                                    color="#fff"
                                                    style={styles.buttonIcon}
                                                />
                                            </>
                                        )}
                                    </LinearGradient>
                                </Pressable>
                            </>
                        ) : (
                            <>
                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>
                                        Verification Code
                                    </Text>
                                    <View style={styles.codeInputContainer}>
                                        <Ionicons
                                            name="shield-checkmark-outline"
                                            size={20}
                                            color={
                                                focusedInput === "code"
                                                    ? "#FF6A13"
                                                    : "#9CA3AF"
                                            }
                                            style={styles.codeIcon}
                                        />
                                        <TextInput
                                            style={[
                                                styles.codeInput,
                                                focusedInput === "code" &&
                                                    styles.codeInputFocused,
                                            ]}
                                            placeholder="Enter 6-digit code"
                                            placeholderTextColor="#9CA3AF"
                                            value={verificationCode}
                                            onChangeText={setVerificationCode}
                                            keyboardType="number-pad"
                                            maxLength={6}
                                            onFocus={() =>
                                                setFocusedInput("code")
                                            }
                                            onBlur={() => setFocusedInput(null)}
                                            returnKeyType="done"
                                            onSubmitEditing={verifyCode}
                                            autoFocus
                                        />
                                    </View>
                                </View>

                                {/* Resend Code */}
                                <TouchableOpacity
                                    style={styles.resendContainer}
                                    onPress={handleResendCode}
                                >
                                    <Text style={styles.resendText}>
                                        Didn't receive the code?{" "}
                                        <Text style={styles.resendLink}>
                                            Resend
                                        </Text>
                                    </Text>
                                </TouchableOpacity>

                                {/* Verify Button */}
                                <Pressable
                                    style={[
                                        styles.mainBtn,
                                        loading && { opacity: 0.7 },
                                    ]}
                                    onPress={verifyCode}
                                    disabled={loading}
                                >
                                    <LinearGradient
                                        colors={["#FF6A13", "#FF8C42"]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.mainBtnGradient}
                                    >
                                        {loading ? (
                                            <ActivityIndicator
                                                color="#fff"
                                                size="small"
                                            />
                                        ) : (
                                            <>
                                                <Text
                                                    style={styles.mainBtnText}
                                                >
                                                    Verify Code
                                                </Text>
                                                <Ionicons
                                                    name="checkmark-circle"
                                                    size={20}
                                                    color="#fff"
                                                    style={styles.buttonIcon}
                                                />
                                            </>
                                        )}
                                    </LinearGradient>
                                </Pressable>
                            </>
                        )}

                        {/* Footer Decoration */}
                        <View style={styles.footer}>
                            <View
                                style={[
                                    styles.footerDot,
                                    step === "phone" && styles.footerDotActive,
                                ]}
                            />
                            <View
                                style={[
                                    styles.footerDot,
                                    step === "code" && styles.footerDotActive,
                                ]}
                            />
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    gradientBackground: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 300,
        zIndex: 0,
    },
    gradientOverlay: {
        flex: 1,
        opacity: 0.05,
    },
    keyboardView: {
        flex: 1,
        zIndex: 1,
    },
    contentContainer: {
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    backBtn: {
        position: "absolute",
        top: 60,
        left: 24,
        zIndex: 10,
    },
    backButtonInner: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#F9FAFB",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    centerWrapper: {
        justifyContent: "center",
        alignItems: "stretch",
        width: "100%",
        marginTop: 40,
    },
    header: {
        marginBottom: 36,
        alignItems: "center",
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#FFF4ED",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
        borderWidth: 2,
        borderColor: "#FFE4D6",
    },
    title: {
        fontSize: 34,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        lineHeight: 24,
        textAlign: "center",
        paddingHorizontal: 20,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 10,
        letterSpacing: 0.2,
    },
    phoneInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
    },
    countryCodeWrapper: {
        height: 56,
        paddingHorizontal: 16,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderTopLeftRadius: 14,
        borderBottomLeftRadius: 14,
        backgroundColor: "#F9FAFB",
        justifyContent: "center",
        borderRightWidth: 0,
    },
    countryCodeText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
    },
    phoneInput: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: "#111827",
        fontWeight: "500",
        paddingHorizontal: 16,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderTopRightRadius: 14,
        borderBottomRightRadius: 14,
        backgroundColor: "#F9FAFB",
        borderLeftWidth: 1.5,
    },
    phoneInputFocused: {
        borderColor: "#FF6A13",
        backgroundColor: "#FFFFFF",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    codeInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
    },
    codeIcon: {
        position: "absolute",
        left: 16,
        zIndex: 1,
    },
    codeInput: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: "#111827",
        fontWeight: "500",
        paddingLeft: 48,
        paddingRight: 16,
        borderWidth: 1.5,
        borderColor: "#E5E7EB",
        borderRadius: 14,
        backgroundColor: "#F9FAFB",
    },
    codeInputFocused: {
        borderColor: "#FF6A13",
        backgroundColor: "#FFFFFF",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    infoBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F9FAFB",
        padding: 16,
        borderRadius: 12,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    infoText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: "#6B7280",
        lineHeight: 20,
    },
    resendContainer: {
        alignSelf: "center",
        marginBottom: 28,
        marginTop: 4,
    },
    resendText: {
        fontSize: 14,
        color: "#6B7280",
        fontWeight: "500",
    },
    resendLink: {
        color: "#FF6A13",
        fontWeight: "700",
    },
    mainBtn: {
        height: 56,
        borderRadius: 28,
        overflow: "hidden",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 24,
    },
    mainBtnGradient: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    mainBtnText: {
        fontSize: 17,
        fontWeight: "700",
        color: "#FFFFFF",
        letterSpacing: 0.5,
    },
    buttonIcon: {
        marginLeft: 8,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
        gap: 8,
    },
    footerDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#E5E7EB",
    },
    footerDotActive: {
        backgroundColor: "#FF6A13",
        width: 24,
    },
});
