import React from "react";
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
import { router } from "expo-router";

export default function Matches() {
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
    ];

    const renderConversation = ({ item }: { item: any }) => (
        <Pressable
            style={styles.conversationItem}
            onPress={() => router.push("/chatScreen")}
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
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
            </View>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#9CA3AF" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search messages..."
                    placeholderTextColor="#9CA3AF"
                />
            </View>

            <FlatList
                data={conversations}
                renderItem={renderConversation}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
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
        fontSize: 24,
        fontWeight: "700",
        color: "#000",
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F4F6",
        marginHorizontal: 20,
        marginBottom: 16,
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
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 12,
    },
    conversationContent: {
        flex: 1,
        cursor: "pointer",
    },
    conversationHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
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
    },
});
