import { View, Text, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function VerifyEmail() {
    const router = useRouter();

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.replace("/login");
        }, 1500);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
            <ActivityIndicator size="large" color="#FF6A13" />
            <Text style={{ marginTop: 10 }}>
                Email verified! Redirecting to login...
            </Text>
        </View>
    );
}
