import {
    View,
    Text,
    StyleSheet,
    Image,
    Pressable,
    Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");
const CARD_HEIGHT = height * 0.68;

export default function Discover() {
    const profiles = [
        {
            id: 1,
            name: "Sarah",
            age: 26,
            distance: "2.5 km away",
            gym: "Gold's Gym Downtown",
            bio: "Fitness enthusiast looking for a gym partner. Love cardio and strength training!",
            goals: ["Weight Loss", "Cardio", "Yoga"],
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800",
        },
    ];

    const currentProfile = profiles[0];

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.logoContainer}>
                    <Image
                        source={require("../../assets/images/dumbbell.png")}
                        style={styles.logoImage}
                    />
                    <Text style={styles.logoText}>GymBuddy</Text>
                </View>

                <View style={styles.headerIcons}>
                    <Ionicons
                        name="notifications-outline"
                        size={26}
                        color="#FF6A13"
                    />
                    <Ionicons name="settings-outline" size={26} color="#000" />
                </View>
            </View>

            {/* Card */}
            <View style={styles.cardContainer}>
                <View style={styles.card}>
                    <Image
                        source={{ uri: currentProfile.image }}
                        style={styles.image}
                    />

                    <LinearGradient
                        colors={["transparent", "rgba(0,0,0,0.8)"]}
                        style={styles.gradientOverlay}
                    />

                    <View style={styles.infoContainer}>
                        <Text style={styles.name}>
                            {currentProfile.name}, {currentProfile.age}
                        </Text>

                        <View style={styles.detailRow}>
                            <Ionicons
                                name="location-outline"
                                size={16}
                                color="#fff"
                            />
                            <Text style={styles.distance}>
                                {currentProfile.distance}
                            </Text>
                        </View>

                        <View style={styles.detailRow}>
                            <Ionicons
                                name="barbell-outline"
                                size={16}
                                color="#fff"
                            />
                            <Text style={styles.gym}>{currentProfile.gym}</Text>
                        </View>

                        <Text style={styles.bio}>{currentProfile.bio}</Text>

                        <View style={styles.goalsContainer}>
                            {currentProfile.goals.map((goal, index) => (
                                <View key={index} style={styles.goalTag}>
                                    <Text style={styles.goalText}>{goal}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <Pressable style={styles.infoButton}>
                        <Ionicons
                            name="information-circle"
                            size={28}
                            color="#fff"
                        />
                    </Pressable>
                </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsContainer}>
                <Pressable style={styles.actionButton}>
                    <Ionicons name="close" size={32} color="#FF6B6B" />
                </Pressable>

                <Pressable style={[styles.actionButton, styles.smallButton]}>
                    <Ionicons name="refresh" size={24} color="#FFC107" />
                </Pressable>

                <Pressable style={[styles.actionButton, styles.likeButton]}>
                    <Ionicons name="heart" size={36} color="#fff" />
                </Pressable>

                <Pressable style={[styles.actionButton, styles.smallButton]}>
                    <Ionicons name="star" size={24} color="#4A90E2" />
                </Pressable>

                <Pressable style={styles.actionButton}>
                    <Ionicons name="flash" size={28} color="#A855F7" />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 10,
    },
    logoContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    logoImage: {
        width: 40,
        height: 30,
    },
    logoText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#FF6A13",
    },
    headerIcons: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
    },
    cardContainer: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 10,
        paddingTop: 5,
    },
    card: {
        width: width - 20,
        height: CARD_HEIGHT,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#000",
        position: "relative",
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    gradientOverlay: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "60%",
    },
    infoContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
    },
    name: {
        fontSize: 28,
        fontWeight: "700",
        color: "#fff",
        marginBottom: 8,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 6,
    },
    distance: {
        fontSize: 14,
        color: "#fff",
        fontWeight: "500",
    },
    gym: {
        fontSize: 14,
        color: "#fff",
        fontWeight: "500",
    },
    bio: {
        fontSize: 14,
        color: "#fff",
        marginTop: 8,
        lineHeight: 20,
    },
    goalsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 12,
    },
    goalTag: {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.3)",
    },
    goalText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
    infoButton: {
        position: "absolute",
        bottom: 20,
        right: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        alignItems: "center",
        justifyContent: "center",
    },
    actionsContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 16,
        gap: 14,
    },
    actionButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    smallButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    likeButton: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "#FF6A13",
    },
});
