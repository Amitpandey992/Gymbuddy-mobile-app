import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useAuth } from "@/context/authContext";
import DropDownPicker from "react-native-dropdown-picker";
import { showInfoToast, showSuccessToast } from "@/utils/toast";

export default function ProfileSetup() {
    const router = useRouter();
    const [fullName, setFullName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("Male");
    const [bio, setBio] = useState("");
    const [gymName, setGymName] = useState("");
    const [fitnessLevel, setFitnessLevel] = useState<
        "Beginner" | "Intermediate" | "Advanced"
    >("Intermediate");
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState<string | null>(null);
    const [items, setItems] = useState([
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
        { label: "Other", value: "other" },
    ]);

    const { profileSetup, loading, user } = useAuth();

    const handleNext = () => {
        if (!fullName || !age || !gender || !bio || !gymName || !fitnessLevel) {
            showInfoToast("Please fill all the fields");
            return;
        }
        if (!user) {
            showInfoToast("Please login first");
            return;
        }
        const data = profileSetup(
            user._id,
            fullName,
            Number(age),
            gender,
            bio,
            gymName,
            fitnessLevel
        );
        if (!data) {
            showInfoToast("Profile Setup Failed");
            return;
        }
        showSuccessToast("Profile Setup Successfully");
        router.push("/fitnessGoals");
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <KeyboardAwareScrollView
                scrollEnabled={!open}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                enableOnAndroid={true}
            >
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Profile Setup</Text>
                    <Text style={styles.stepIndicator}>1/3</Text>
                </View>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    placeholderTextColor="#9CA3AF"
                    value={fullName}
                    onChangeText={setFullName}
                />
                <View style={styles.row}>
                    <View style={styles.halfWidth}>
                        <Text style={styles.label}>Age</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="25"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="numeric"
                            value={age}
                            onChangeText={setAge}
                        />
                    </View>
                    <View style={styles.halfWidth}>
                        <Text style={styles.label}>Gender</Text>
                        <View style={styles.genderContainer}>
                            <DropDownPicker
                                open={open}
                                value={value}
                                items={items}
                                setOpen={setOpen}
                                setValue={setValue}
                                setItems={setItems}
                                placeholder="Select gender"
                                listMode="SCROLLVIEW"
                                style={{
                                    borderColor: "#E5E7EB",
                                    backgroundColor: "#fff",
                                }}
                                dropDownContainerStyle={{
                                    borderColor: "#E5E7EB",
                                }}
                            />
                        </View>
                    </View>
                </View>
                <Text style={styles.label}>Bio</Text>
                <TextInput
                    style={[styles.input, styles.bioInput]}
                    placeholder="Tell us about yourself..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    value={bio}
                    onChangeText={setBio}
                />
                <Text style={styles.label}>Gym Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Gold's Gym Downtown"
                    placeholderTextColor="#9CA3AF"
                    value={gymName}
                    onChangeText={setGymName}
                />
                <Text style={styles.label}>Fitness Level</Text>
                <View style={styles.fitnessLevelContainer}>
                    <Pressable
                        style={[
                            styles.levelButton,
                            fitnessLevel === "Beginner" &&
                                styles.levelButtonActive,
                        ]}
                        onPress={() => setFitnessLevel("Beginner")}
                    >
                        <Text
                            style={[
                                styles.levelButtonText,
                                fitnessLevel === "Beginner" &&
                                    styles.levelButtonTextActive,
                            ]}
                        >
                            Beginner
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[
                            styles.levelButton,
                            fitnessLevel === "Intermediate" &&
                                styles.levelButtonActive,
                        ]}
                        onPress={() => setFitnessLevel("Intermediate")}
                    >
                        <Text
                            style={[
                                styles.levelButtonText,
                                fitnessLevel === "Intermediate" &&
                                    styles.levelButtonTextActive,
                            ]}
                        >
                            Intermediate
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[
                            styles.levelButton,
                            fitnessLevel === "Advanced" &&
                                styles.levelButtonActive,
                        ]}
                        onPress={() => setFitnessLevel("Advanced")}
                    >
                        <Text
                            style={[
                                styles.levelButtonText,
                                fitnessLevel === "Advanced" &&
                                    styles.levelButtonTextActive,
                            ]}
                        >
                            Advanced
                        </Text>
                    </Pressable>
                </View>
            </KeyboardAwareScrollView>
            <View style={styles.buttonContainer}>
                <Pressable style={styles.nextButton} onPress={handleNext}>
                    <Text style={styles.nextButtonText}>
                        {loading ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            "Next"
                        )}
                    </Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 70,
        paddingBottom: 100,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 30,
    },
    backButton: { width: 40 },
    headerTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#000",
        flex: 1,
        textAlign: "center",
    },
    stepIndicator: { fontSize: 14, color: "#FF6A13", fontWeight: "600" },
    photoContainer: {
        alignSelf: "center",
        marginBottom: 8,
        position: "relative",
    },
    photoCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",
    },
    addPhotoButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#FF6A13",
        alignItems: "center",
        justifyContent: "center",
    },
    addPhotoText: {
        textAlign: "center",
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        height: 48,
        paddingHorizontal: 12,
        marginBottom: 16,
        fontSize: 14,
        color: "#000",
    },
    row: { flexDirection: "row", gap: 12 },
    halfWidth: { flex: 1 },
    genderContainer: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        height: 48,
        paddingHorizontal: 12,
        marginBottom: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    genderText: { fontSize: 14, color: "#000" },

    bioInput: { height: 100, paddingTop: 12 },
    fitnessLevelContainer: { flexDirection: "row", gap: 8, marginBottom: 30 },
    levelButton: {
        flex: 1,
        height: 44,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
    },
    levelButtonActive: {
        backgroundColor: "#FF6A13",
        borderColor: "#FF6A13",
    },
    levelButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#6B7280",
    },
    levelButtonTextActive: {
        color: "#fff",
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 30,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
    },
    nextButton: {
        backgroundColor: "#FF6A13",
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
    },
    nextButtonText: { fontSize: 17, color: "#fff", fontWeight: "700" },
});
