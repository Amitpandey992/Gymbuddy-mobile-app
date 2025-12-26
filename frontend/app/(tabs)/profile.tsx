import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Profile() {
    const router = useRouter();

    const user = {
        name: "Sarah Johnson",
        age: 26,
        bio: "Fitness enthusiast looking for a gym partner. Love cardio and strength training! Always up for trying new workout routines and challenges.",
        gym: "Gold's Gym Downtown",
        fitnessLevel: "Intermediate",
        goals: ["Weight Loss", "Cardio", "Yoga", "Strength Training"],
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
        images: [
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
        ],
        stats: {
            matches: 47,
            workouts: 132,
            streak: 15,
        },
        preferences: {
            workoutFrequency: "5 days/week",
            experience: "2 years",
            preferredTime: "Evening (6-8 PM)",
        },
    };

    return (
        <View style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Header with Gradient */}
                <LinearGradient
                    colors={["#FF6A13", "#FF8C42"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.headerGradient}
                >
                    <View style={styles.header}>
                        
                        <Image
                            source={require("../../assets/images/dumbbell.png")}
                            style={{ width: 30, height: 30 }}
                        />
                        {/* <Text style={styles.headerTitle}>GymB</Text> */}
                        <Pressable
                            style={styles.settingsButton}
                            onPress={() => router.push("/settings")}
                        >
                            <Ionicons
                                name="settings-outline"
                                size={24}
                                color="#fff"
                            />
                        </Pressable>
                    </View>
                </LinearGradient>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: user.avatar }}
                            style={styles.avatar}
                        />
                        <Pressable style={styles.editAvatarButton}>
                            <Ionicons name="camera" size={18} color="#fff" />
                        </Pressable>
                    </View>

                    <Text style={styles.name}>
                        {user.name}, {user.age}
                    </Text>

                    <View style={styles.locationRow}>
                        <Ionicons name="barbell" size={16} color="#6B7280" />
                        <Text style={styles.gym}>{user.gym}</Text>
                    </View>

                    <View style={styles.levelBadge}>
                        <Text style={styles.levelText}>{user.fitnessLevel}</Text>
                    </View>

                    {/* Edit Profile Button */}
                    <Pressable
                        style={styles.editButton}
                        onPress={() => router.push("/editProfile")}
                    >
                        <Ionicons
                            name="create-outline"
                            size={20}
                            color="#FF6A13"
                        />
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </Pressable>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Ionicons name="people" size={28} color="#FF6A13" />
                        <Text style={styles.statValue}>{user.stats.matches}</Text>
                        <Text style={styles.statLabel}>Matches</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Ionicons name="barbell" size={28} color="#FF6A13" />
                        <Text style={styles.statValue}>{user.stats.workouts}</Text>
                        <Text style={styles.statLabel}>Workouts</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Ionicons name="flame" size={28} color="#FF6A13" />
                        <Text style={styles.statValue}>{user.stats.streak}</Text>
                        <Text style={styles.statLabel}>Day Streak</Text>
                    </View>
                </View>

                {/* About Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About Me</Text>
                    <View style={styles.card}>
                        <Text style={styles.bioText}>{user.bio}</Text>
                    </View>
                </View>

                {/* Fitness Goals */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Fitness Goals</Text>
                    <View style={styles.goalsContainer}>
                        {user.goals.map((goal, index) => (
                            <View key={index} style={styles.goalChip}>
                                <Text style={styles.goalText}>{goal}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Workout Preferences */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Workout Preferences</Text>
                    <View style={styles.card}>
                        <View style={styles.preferenceRow}>
                            <View style={styles.preferenceIcon}>
                                <Ionicons
                                    name="calendar-outline"
                                    size={20}
                                    color="#FF6A13"
                                />
                            </View>
                            <View style={styles.preferenceText}>
                                <Text style={styles.preferenceLabel}>
                                    Frequency
                                </Text>
                                <Text style={styles.preferenceValue}>
                                    {user.preferences.workoutFrequency}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.preferenceRow}>
                            <View style={styles.preferenceIcon}>
                                <Ionicons
                                    name="trophy-outline"
                                    size={20}
                                    color="#FF6A13"
                                />
                            </View>
                            <View style={styles.preferenceText}>
                                <Text style={styles.preferenceLabel}>
                                    Experience
                                </Text>
                                <Text style={styles.preferenceValue}>
                                    {user.preferences.experience}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.preferenceRow}>
                            <View style={styles.preferenceIcon}>
                                <Ionicons
                                    name="time-outline"
                                    size={20}
                                    color="#FF6A13"
                                />
                            </View>
                            <View style={styles.preferenceText}>
                                <Text style={styles.preferenceLabel}>
                                    Preferred Time
                                </Text>
                                <Text style={styles.preferenceValue}>
                                    {user.preferences.preferredTime}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Photos Grid */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>My Photos</Text>
                        <Pressable>
                            <Text style={styles.addPhotoText}>+ Add Photo</Text>
                        </Pressable>
                    </View>
                    <View style={styles.photosGrid}>
                        {user.images.map((image, index) => (
                            <View key={index} style={styles.photoContainer}>
                                <Image
                                    source={{ uri: image }}
                                    style={styles.gridImage}
                                />
                            </View>
                        ))}
                        <Pressable style={styles.addPhotoBox}>
                            <Ionicons name="add" size={32} color="#9CA3AF" />
                        </Pressable>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    scrollContent: {
        paddingBottom: 40,
    },
    headerGradient: {
        paddingBottom: 20,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#fff",
    },
    settingsButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        alignItems: "center",
        justifyContent: "center",
    },
    profileCard: {
        backgroundColor: "#fff",
        marginHorizontal: 20,
        marginTop: -10,
        borderRadius: 20,
        padding: 24,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    avatarContainer: {
        position: "relative",
        marginBottom: 16,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: "#fff",
    },
    editAvatarButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#FF6A13",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 3,
        borderColor: "#fff",
    },
    name: {
        fontSize: 26,
        fontWeight: "700",
        color: "#000",
        marginBottom: 8,
    },
    locationRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 12,
    },
    gym: {
        fontSize: 15,
        color: "#6B7280",
    },
    levelBadge: {
        backgroundColor: "#FFF5F0",
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#FF6A13",
        marginBottom: 16,
    },
    levelText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#FF6A13",
    },
    editButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 24,
        borderWidth: 1.5,
        borderColor: "#FF6A13",
    },
    editButtonText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#FF6A13",
    },
    statsContainer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    statItem: {
        flex: 1,
        alignItems: "center",
        gap: 6,
    },
    statValue: {
        fontSize: 22,
        fontWeight: "700",
        color: "#000",
    },
    statLabel: {
        fontSize: 12,
        color: "#6B7280",
        fontWeight: "500",
    },
    statDivider: {
        width: 1,
        backgroundColor: "#E5E7EB",
        marginHorizontal: 12,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#000",
        marginBottom: 12,
    },
    addPhotoText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#FF6A13",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    bioText: {
        fontSize: 15,
        color: "#374151",
        lineHeight: 24,
    },
    goalsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    goalChip: {
        backgroundColor: "#fff",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: "#FF6A13",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    goalText: {
        color: "#FF6A13",
        fontSize: 14,
        fontWeight: "600",
    },
    preferenceRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    preferenceIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FFF5F0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    preferenceText: {
        flex: 1,
    },
    preferenceLabel: {
        fontSize: 13,
        color: "#6B7280",
        marginBottom: 2,
    },
    preferenceValue: {
        fontSize: 15,
        fontWeight: "600",
        color: "#000",
    },
    divider: {
        height: 1,
        backgroundColor: "#F3F4F6",
    },
    photosGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    photoContainer: {
        width: "31.5%",
        aspectRatio: 1,
        borderRadius: 12,
        overflow: "hidden",
    },
    gridImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    addPhotoBox: {
        width: "31.5%",
        aspectRatio: 1,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#E5E7EB",
        borderStyle: "dashed",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F9FAFB",
    },
});