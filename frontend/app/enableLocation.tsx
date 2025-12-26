import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    TouchableOpacity,
    Dimensions,
    ActivityIndicator,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "@/context/authContext";
import * as Location from "expo-location";

const { width } = Dimensions.get("window");

export default function EnableLocation() {
    const { updateLocation, user } = useAuth();
    const [loading, setLoading] = useState(false);

    // console.log("user data", user);

    const handleAllowLocation = async () => {
        setLoading(true);

        try {
            const { status } =
                await Location.requestForegroundPermissionsAsync();

            if (status !== "granted") {
                Alert.alert(
                    "Permission Denied",
                    "Please enable location permissions in your device settings to find gym buddies nearby.",
                    [
                        { text: "Cancel", style: "cancel" },
                        {
                            text: "Open Settings",
                            onPress: () =>
                                Location.enableNetworkProviderAsync(),
                        },
                    ]
                );
                setLoading(false);
                return;
            }

            let location;
            try {
                location = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });
            } catch (err) {
                console.log(
                    "Current location unavailable, trying last known..."
                );
                location = await Location.getLastKnownPositionAsync();
            }

            if (!location) {
                // Fallback for emulator/development if no location is set
                console.warn(
                    "Location services failed. Using default fallback location (San Francisco)."
                );
                location = {
                    coords: {
                        latitude: 37.7749,
                        longitude: -122.4194,
                    },
                };
            }

            const { latitude, longitude } = location.coords;

            console.log("Location obtained:", { latitude, longitude });

            if (!user) {
                throw new Error("User not found");
            }

            await updateLocation(user._id, latitude, longitude);

            router.push("/profileSetup");
        } catch (error: any) {
            console.error("Location error:", error);
            Alert.alert(
                "Location Error",
                "Unable to get your location. Please try again or skip for now.",
                [{ text: "OK" }]
            );
        } finally {
            setLoading(false);
        }
    };
    const handleSkip = () => {
        return router.push("/profileSetup");
    };

    const handleBack = () => {
        return router.back();
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>

            <View style={styles.mapContainer}>
                <Ionicons name="location" size={48} color="#FF6A13" />
            </View>

            <Text style={styles.title}>Enable Location</Text>

            <Text style={styles.subtitle}>Find gym buddies near you</Text>

            <Text style={styles.description}>
                We&apos;ll use your location to show you people working out
                nearby
            </Text>

            <Pressable
                style={styles.allowButton}
                onPress={handleAllowLocation}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.allowButtonText}>
                        Allow Location Access
                    </Text>
                )}
            </Pressable>

            <Pressable onPress={handleSkip}>
                <Text style={styles.skipText}>Skip for Now</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        paddingHorizontal: 20,
    },
    backButton: {
        marginTop: 50,
        marginBottom: 30,
        width: 40,
        height: 40,
        justifyContent: "center",
    },
    mapContainer: {
        width: width - 40,
        height: 180,
        backgroundColor: "#E5E7EB",
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 40,
        alignSelf: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#000",
        textAlign: "center",
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 8,
    },
    description: {
        fontSize: 13,
        color: "#6B7280",
        textAlign: "center",
        lineHeight: 20,
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    allowButton: {
        backgroundColor: "#FF6A13",
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
        marginHorizontal: 10,
    },
    allowButtonText: {
        fontSize: 17,
        color: "#fff",
        fontWeight: "700",
    },
    skipText: {
        fontSize: 15,
        color: "#6B7280",
        textAlign: "center",
        fontWeight: "500",
    },
});
