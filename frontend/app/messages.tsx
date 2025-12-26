import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    FlatList,
    Pressable,
    TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Messages() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Matches");

    const conversations = [
        {
            id: 1,
            name: "Jessica",
            message: "See you at the gym tomorrow! 💪",
            time: "2m",
            avatar: "https://i.pravatar.cc/150?img=1",
            unread: true,
        },
        {
            id: 2,
            name: "David",
            message: "Thanks for the workout tips!",
            time: "1h",
            avatar: "https://i.pravatar.cc/150?img=3",
            unread: false,
        },
        {
            id: 3,
            name: "Rachel",
            message: "Want to try their new CrossFit class?",
            time: "3h",
            avatar: "https://i.pravatar.cc/150?img=5",
            unread: false,
        },
        {
            id: 4,
            name: "Chris",
            message: "Great session today! 🔥",
            time: "1d",
            avatar: "https://i.pravatar.cc/150?img=7",
            unread: false,
        },
    ];

    const renderConversation = ({ item }) => (
        <Pressable
            style={styles.conversationItem}
            onPress={() => {
                // Navigate to chat screen
                // router.push(`/chat/${item.id}`);
            }}
        >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.conversationContent}>
                <View style={styles.conversationHeader}>
                    <Text style={styles.conversationName}>{item.name}</Text>
                    <Text style={styles.conversationTime}>{item.time}</Text>
                </View>
                <Text
                    style={[
                        styles.conversationMessage,
                        item.unread && styles.unreadMessage,
                    ]}
                    numberOfLines={1}
                >
                    {item.message}
                </Text>
            </View>
            {item.unread && <View style={styles.unreadDot} />}
        </Pressable>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>MESSAGES</Text>
            </View>

            {/* Tab Navigation */}
            <View style={styles.tabContainer}>
                <Pressable
                    style={styles.tabButton}
                    onPress={() => setActiveTab("Matches")}
                >
                    <Ionicons name="close" size={24} color="#9CA3AF" />
                </Pressable>

                <Pressable
                    style={styles.tabButton}
                    onPress={() => setActiveTab("Refresh")}
                >
                    <Ionicons name="refresh" size={24} color="#FFC107" />
                </Pressable>

                <Pressable
                    style={[styles.tabButton, styles.activeTab]}
                    onPress={() => setActiveTab("Messages")}
                >
                    <Ionicons name="chatbubble" size={24} color="#FF6A13" />
                    <Text style={styles.tabLabel}>Matches</Text>
                </Pressable>

                <Pressable
                    style={styles.tabButton}
                    onPress={() => setActiveTab("Explore")}
                >
                    <Ionicons
                        name="compass-outline"
                        size={24}
                        color="#9CA3AF"
                    />
                    <Text style={styles.tabLabelInactive}>Explore</Text>
                </Pressable>

                <Pressable
                    style={styles.tabButton}
                    onPress={() => setActiveTab("Profile")}
                >
                    <Ionicons name="person-outline" size={24} color="#9CA3AF" />
                    <Text style={styles.tabLabelInactive}>Profile</Text>
                </Pressable>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#9CA3AF" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search messages..."
                    placeholderTextColor="#9CA3AF"
                />
            </View>

            {/* Conversations List */}
            <FlatList
                data={conversations}
                renderItem={renderConversation}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 16,
    },
    headerTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: "#9CA3AF",
        letterSpacing: 1.5,
    },
    tabContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    tabButton: {
        alignItems: "center",
        gap: 4,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: "#FF6A13",
        paddingBottom: 8,
    },
    tabLabel: {
        fontSize: 10,
        color: "#FF6A13",
        fontWeight: "600",
    },
    tabLabelInactive: {
        fontSize: 10,
        color: "#9CA3AF",
        fontWeight: "600",
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F4F6",
        marginHorizontal: 20,
        marginVertical: 16,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: "#000",
    },
    listContent: {
        paddingHorizontal: 20,
    },
    conversationItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
        position: "relative",
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 12,
    },
    conversationContent: {
        flex: 1,
    },
    conversationHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 4,
    },
    conversationName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#000",
    },
    conversationTime: {
        fontSize: 12,
        color: "#9CA3AF",
    },
    conversationMessage: {
        fontSize: 14,
        color: "#6B7280",
    },
    unreadMessage: {
        color: "#000",
        fontWeight: "600",
    },
    unreadDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: "#FF6A13",
        position: "absolute",
        right: 0,
        top: "50%",
        marginTop: -5,
    },
});
