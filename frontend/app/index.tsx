import { Redirect } from "expo-router";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useAuth } from "@/context/authContext";

export default function Index() {
    const { accessToken, loading } = useAuth();

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#FF6A13" />
            </View>
        );
    }

    if (accessToken) {
        return <Redirect href="/(tabs)/discover" />;
    }

    return <Redirect href="/welcome" />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
});
