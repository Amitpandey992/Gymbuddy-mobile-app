import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    Pressable,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ChatScreen() {
    const router = useRouter();
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hey! I saw you're also at Gold's Gym. Would love to have a workout buddy!",
            time: "10:30 AM",
            isSender: false,
        },
        {
            id: 2,
            text: "That would be great! I usually go in the evenings around 6 PM.",
            time: "10:34 AM",
            isSender: true,
        },
        {
            id: 3,
            text: "Perfect! That's my usual time too. See you tomorrow? 💪",
            time: "10:35 AM",
            isSender: false,
        },
        {
            id: 4,
            text: "Sounds good! See you then! ✨",
            time: "10:38 AM",
            isSender: true,
        },
    ]);

    const flatListRef: any = useRef(null);

    const user = {
        name: "Jessica",
        distance: "2.5 km away",
        avatar: "https://i.pravatar.cc/150?img=1",
    };

    useEffect(() => {
        // Scroll to bottom when messages change
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
    }, [messages]);

    const handleSend = () => {
        if (message.trim()) {
            const newMessage = {
                id: messages.length + 1,
                text: message.trim(),
                time: new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                isSender: true,
            };
            setMessages([...messages, newMessage]);
            setMessage("");
            Keyboard.dismiss();
        }
    };

    const renderMessage = ({ item }: { item: any }) => (
        <View
            style={[
                styles.messageContainer,
                item.isSender
                    ? styles.senderContainer
                    : styles.receiverContainer,
            ]}
        >
            {!item.isSender && (
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
            )}
            <View
                style={[
                    styles.messageBubble,
                    item.isSender ? styles.senderBubble : styles.receiverBubble,
                ]}
            >
                <Text
                    style={[
                        styles.messageText,
                        item.isSender ? styles.senderText : styles.receiverText,
                    ]}
                >
                    {item.text}
                </Text>
                <Text
                    style={[
                        styles.timeText,
                        item.isSender
                            ? styles.senderTimeText
                            : styles.receiverTimeText,
                    ]}
                >
                    {item.time}
                </Text>
            </View>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#000" />
                    </Pressable>
                    <Image
                        source={{ uri: user.avatar }}
                        style={styles.headerAvatar}
                    />
                    <View>
                        <Text style={styles.headerName}>{user.name}</Text>
                        <Text style={styles.headerDistance}>
                            {user.distance}
                        </Text>
                    </View>
                </View>
                <Pressable style={styles.menuButton}>
                    <Ionicons name="ellipsis-vertical" size={24} color="#000" />
                </Pressable>
            </View>

            {/* Messages List */}
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.messagesList}
                showsVerticalScrollIndicator={false}
                onContentSizeChange={() =>
                    flatListRef.current?.scrollToEnd({ animated: true })
                }
            />

            {/* Input Area */}
            <View style={styles.inputContainer}>
                <Pressable style={styles.addButton}>
                    <Ionicons name="add-circle" size={28} color="#9CA3AF" />
                </Pressable>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    placeholderTextColor="#9CA3AF"
                    value={message}
                    onChangeText={setMessage}
                    multiline
                />
                <Pressable
                    style={[
                        styles.sendButton,
                        message.trim() && styles.sendButtonActive,
                    ]}
                    onPress={handleSend}
                    disabled={!message.trim()}
                >
                    <Ionicons
                        name="send"
                        size={20}
                        color={message.trim() ? "#fff" : "#9CA3AF"}
                    />
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingVertical: 10,
        marginBottom: 25,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingTop: 50,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
        backgroundColor: "#fff",
    },
    headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    backButton: {
        padding: 4,
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    headerName: {
        fontSize: 16,
        fontWeight: "700",
        color: "#000",
    },
    headerDistance: {
        fontSize: 12,
        color: "#6B7280",
        marginTop: 2,
    },
    menuButton: {
        padding: 4,
    },
    messagesList: {
        paddingHorizontal: 16,
        paddingVertical: 20,
    },
    messageContainer: {
        flexDirection: "row",
        marginBottom: 16,
        alignItems: "flex-end",
    },
    senderContainer: {
        justifyContent: "flex-end",
    },
    receiverContainer: {
        justifyContent: "flex-start",
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 8,
    },
    messageBubble: {
        maxWidth: "75%",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
    },
    senderBubble: {
        backgroundColor: "#FF6A13",
        borderBottomRightRadius: 4,
        marginLeft: "auto",
    },
    receiverBubble: {
        backgroundColor: "#F3F4F6",
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
        marginBottom: 4,
    },
    senderText: {
        color: "#fff",
    },
    receiverText: {
        color: "#000",
    },
    timeText: {
        fontSize: 11,
        marginTop: 2,
    },
    senderTimeText: {
        color: "rgba(255, 255, 255, 0.7)",
        textAlign: "right",
    },
    receiverTimeText: {
        color: "#9CA3AF",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
        backgroundColor: "#fff",
        gap: 8,
    },
    addButton: {
        padding: 4,
    },
    input: {
        flex: 1,
        backgroundColor: "#F3F4F6",
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
        maxHeight: 100,
        color: "#000",
    },
    sendButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",
    },
    sendButtonActive: {
        backgroundColor: "#FF6A13",
    },
});
