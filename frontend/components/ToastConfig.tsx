import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const toastConfig = {
    success: (props: any) => (
        <View style={styles.toastContainer}>
            <View style={[styles.toast, styles.successToast]}>
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="#10B981"
                    />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.toastTitle}>{props.text1}</Text>
                    {props.text2 && (
                        <Text style={styles.toastMessage}>{props.text2}</Text>
                    )}
                </View>
            </View>
        </View>
    ),

    error: (props: any) => (
        <View style={styles.toastContainer}>
            <View style={[styles.toast, styles.errorToast]}>
                <View style={styles.iconContainer}>
                    <Ionicons name="close-circle" size={24} color="#EF4444" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.toastTitle}>{props.text1}</Text>
                    {props.text2 && (
                        <Text style={styles.toastMessage}>{props.text2}</Text>
                    )}
                </View>
            </View>
        </View>
    ),

    info: (props: any) => (
        <View style={styles.toastContainer}>
            <View style={[styles.toast, styles.infoToast]}>
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="information-circle"
                        size={24}
                        color="#3B82F6"
                    />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.toastTitle}>{props.text1}</Text>
                    {props.text2 && (
                        <Text style={styles.toastMessage}>{props.text2}</Text>
                    )}
                </View>
            </View>
        </View>
    ),

    warning: (props: any) => (
        <View style={styles.toastContainer}>
            <View style={[styles.toast, styles.warningToast]}>
                <View style={styles.iconContainer}>
                    <Ionicons name="warning" size={24} color="#F59E0B" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.toastTitle}>{props.text1}</Text>
                    {props.text2 && (
                        <Text style={styles.toastMessage}>{props.text2}</Text>
                    )}
                </View>
            </View>
        </View>
    ),
};

const styles = StyleSheet.create({
    toastContainer: {
        width: "90%",
        paddingHorizontal: 16,
    },
    toast: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    successToast: {
        backgroundColor: "#fff",
        borderLeftWidth: 4,
        borderLeftColor: "#10B981",
    },
    errorToast: {
        backgroundColor: "#fff",
        borderLeftWidth: 4,
        borderLeftColor: "#EF4444",
    },
    infoToast: {
        backgroundColor: "#fff",
        borderLeftWidth: 4,
        borderLeftColor: "#3B82F6",
    },
    warningToast: {
        backgroundColor: "#fff",
        borderLeftWidth: 4,
        borderLeftColor: "#F59E0B",
    },
    iconContainer: {
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    toastTitle: {
        fontSize: 15,
        fontWeight: "500",
        color: "#000",
        marginBottom: 2,
    },
    toastMessage: {
        fontSize: 13,
        color: "#6B7280",
        lineHeight: 18,
    },
});
