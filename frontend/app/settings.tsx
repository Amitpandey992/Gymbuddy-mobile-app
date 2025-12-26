import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Settings() {
    const router = useRouter();
    const [notifications, setNotifications] = useState(true);
    const [matchNotifications, setMatchNotifications] = useState(true);
    const [messageNotifications, setMessageNotifications] = useState(true);
    const [showDistance, setShowDistance] = useState(true);
    const [showOnlineStatus, setShowOnlineStatus] = useState(false);

    const settingsSections = [
        {
            title: "Account",
            items: [
                {
                    id: 1,
                    icon: "person-outline",
                    title: "Edit Profile",
                    subtitle: "Update your personal information",
                    onPress: () => console.log("edit-profile"),
                },
                {
                    id: 2,
                    icon: "lock-closed-outline",
                    title: "Change Password",
                    subtitle: "Update your password",
                    onPress: () => console.log("Change Password"),
                },
                {
                    id: 3,
                    icon: "mail-outline",
                    title: "Email Address",
                    subtitle: "sarah.j@email.com",
                    onPress: () => console.log("Email"),
                },
                {
                    id: 4,
                    icon: "call-outline",
                    title: "Phone Number",
                    subtitle: "+1 234 567 8900",
                    onPress: () => console.log("Phone"),
                },
            ],
        },
        {
            title: "Notifications",
            items: [
                {
                    id: 1,
                    icon: "notifications-outline",
                    title: "Push Notifications",
                    subtitle: "Enable all notifications",
                    hasSwitch: true,
                    value: notifications,
                    onToggle: setNotifications,
                },
                {
                    id: 2,
                    icon: "heart-outline",
                    title: "New Matches",
                    subtitle: "Get notified about new matches",
                    hasSwitch: true,
                    value: matchNotifications,
                    onToggle: setMatchNotifications,
                },
                {
                    id: 3,
                    icon: "chatbubble-outline",
                    title: "Messages",
                    subtitle: "Get notified about new messages",
                    hasSwitch: true,
                    value: messageNotifications,
                    onToggle: setMessageNotifications,
                },
            ],
        },
        {
            title: "Privacy",
            items: [
                {
                    id: 1,
                    icon: "location-outline",
                    title: "Show Distance",
                    subtitle: "Display your distance to others",
                    hasSwitch: true,
                    value: showDistance,
                    onToggle: setShowDistance,
                },
                {
                    id: 2,
                    icon: "eye-outline",
                    title: "Show Online Status",
                    subtitle: "Let others see when you're active",
                    hasSwitch: true,
                    value: showOnlineStatus,
                    onToggle: setShowOnlineStatus,
                },
                {
                    id: 3,
                    icon: "shield-checkmark-outline",
                    title: "Privacy Settings",
                    subtitle: "Control who can see your profile",
                    onPress: () => console.log("Privacy"),
                },
                {
                    id: 4,
                    icon: "people-outline",
                    title: "Blocked Users",
                    subtitle: "Manage blocked accounts",
                    onPress: () => console.log("Blocked Users"),
                },
            ],
        },
        {
            title: "Preferences",
            items: [
                {
                    id: 1,
                    icon: "options-outline",
                    title: "Discovery Settings",
                    subtitle: "Age range, distance, and more",
                    onPress: () => console.log("Discovery"),
                },
                {
                    id: 2,
                    icon: "barbell-outline",
                    title: "Fitness Preferences",
                    subtitle: "Update your workout goals",
                    onPress: () => console.log("Fitness Preferences"),
                },
                {
                    id: 3,
                    icon: "location-outline",
                    title: "Location",
                    subtitle: "Manage your location settings",
                    onPress: () => console.log("Location"),
                },
            ],
        },
        {
            title: "Subscription",
            items: [
                {
                    id: 1,
                    icon: "star-outline",
                    title: "Premium Membership",
                    subtitle: "Upgrade to premium",
                    badge: "Premium",
                    onPress: () => console.log("Premium"),
                },
                {
                    id: 2,
                    icon: "card-outline",
                    title: "Payment Methods",
                    subtitle: "Manage payment options",
                    onPress: () => console.log("Payment"),
                },
                {
                    id: 3,
                    icon: "receipt-outline",
                    title: "Billing History",
                    subtitle: "View past transactions",
                    onPress: () => console.log("Billing"),
                },
            ],
        },
        {
            title: "Support & About",
            items: [
                {
                    id: 1,
                    icon: "help-circle-outline",
                    title: "Help Center",
                    subtitle: "Get help and support",
                    onPress: () => console.log("Help"),
                },
                {
                    id: 2,
                    icon: "chatbubbles-outline",
                    title: "Contact Us",
                    subtitle: "Reach out to our team",
                    onPress: () => console.log("Contact"),
                },
                {
                    id: 3,
                    icon: "document-text-outline",
                    title: "Terms & Conditions",
                    onPress: () => console.log("Terms"),
                },
                {
                    id: 4,
                    icon: "shield-outline",
                    title: "Privacy Policy",
                    onPress: () => console.log("Privacy Policy"),
                },
                {
                    id: 5,
                    icon: "information-circle-outline",
                    title: "About GymBuddy",
                    subtitle: "Version 1.0.0",
                    onPress: () => console.log("About"),
                },
            ],
        },
    ];

    const renderSettingItem = (item: any) => (
        <Pressable
            key={item.id}
            style={styles.settingItem}
            onPress={item.onPress}
        >
            <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                    <Ionicons name={item.icon} size={22} color="#FF6A13" />
                </View>
                <View style={styles.settingText}>
                    <Text style={styles.settingTitle}>{item.title}</Text>
                    {item.subtitle && (
                        <Text style={styles.settingSubtitle}>
                            {item.subtitle}
                        </Text>
                    )}
                </View>
            </View>
            <View style={styles.settingRight}>
                {item.badge && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                )}
                {item.hasSwitch ? (
                    <Switch
                        value={item.value}
                        onValueChange={item.onToggle}
                        trackColor={{ false: "#D1D5DB", true: "#FFB89D" }}
                        thumbColor={item.value ? "#FF6A13" : "#f4f3f4"}
                    />
                ) : (
                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#9CA3AF"
                    />
                )}
            </View>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </Pressable>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {settingsSections.map((section, index) => (
                    <View key={index} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <View style={styles.settingsContainer}>
                            {section.items.map(renderSettingItem)}
                        </View>
                    </View>
                ))}

                {/* Logout Button */}
                <Pressable style={styles.logoutButton}>
                    <Ionicons
                        name="log-out-outline"
                        size={22}
                        color="#EF4444"
                    />
                    <Text style={styles.logoutText}>Log Out</Text>
                </Pressable>

                {/* Delete Account */}
                <Pressable style={styles.deleteButton}>
                    <Text style={styles.deleteText}>Delete Account</Text>
                </Pressable>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 16,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#000",
    },
    scrollContent: {
        paddingBottom: 40,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#6B7280",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 12,
        paddingLeft: 4,
    },
    settingsContainer: {
        backgroundColor: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    settingItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    settingLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FFF5F0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    settingText: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000",
        marginBottom: 2,
    },
    settingSubtitle: {
        fontSize: 13,
        color: "#6B7280",
    },
    settingRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    badge: {
        backgroundColor: "#FFF5F0",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#FF6A13",
    },
    badgeText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#FF6A13",
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        marginHorizontal: 20,
        marginTop: 32,
        padding: 16,
        borderRadius: 12,
        gap: 8,
        borderWidth: 1.5,
        borderColor: "#FEE2E2",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "700",
        color: "#EF4444",
    },
    deleteButton: {
        alignItems: "center",
        marginTop: 16,
        marginBottom: 8,
    },
    deleteText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#9CA3AF",
        textDecorationLine: "underline",
    },
});
