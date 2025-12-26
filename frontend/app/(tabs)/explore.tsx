import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Explore() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Explore</Text>
            <Text style={styles.subtitle}>Coming soon...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#000",
    },
    subtitle: {
        fontSize: 16,
        color: "#6B7280",
        marginTop: 8,
    },
});