import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    Dimensions,
    Alert,
    ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const PHOTO_SIZE = (width - 60) / 3;

export default function PhotoUpload() {
    const [photos, setPhotos] = useState<(string | null)[]>([
        null,
        null,
        null,
        null,
        null,
        null,
    ]);
    const [uploading, setUploading] = useState(false);

    const pickImage = async (index: number) => {
        // Simulating image picker
        Alert.alert("Add Photo", "Choose an option", [
            {
                text: "Take Photo",
                onPress: () => handleImagePicked(index, "camera"),
            },
            {
                text: "Choose from Library",
                onPress: () => handleImagePicked(index, "library"),
            },
            { text: "Cancel", style: "cancel" },
        ]);
    };

    const handleImagePicked = (index: number, source: string) => {
        // Simulating image selection with placeholder
        const demoImages = [
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400",
            "https://images.unsplash.com/photo-1558403194-611308249627?w=400",
            "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=400",
            "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400",
        ];

        const newPhotos = [...photos];
        newPhotos[index] = demoImages[index];
        setPhotos(newPhotos);
    };

    const removePhoto = (index: number) => {
        const newPhotos = [...photos];
        newPhotos[index] = null;
        setPhotos(newPhotos);
    };

    const reorderPhotos = (fromIndex: number, toIndex: number) => {
        const newPhotos = [...photos];
        const [movedPhoto] = newPhotos.splice(fromIndex, 1);
        newPhotos.splice(toIndex, 0, movedPhoto);
        setPhotos(newPhotos);
    };

    const handleContinue = () => {
        const uploadedCount = photos.filter((p) => p !== null).length;
        if (uploadedCount < 2) {
            Alert.alert(
                "Add More Photos",
                "Please add at least 2 photos to continue"
            );
            return;
        }
        Alert.alert("Success", "Photos uploaded successfully!");
    };

    const renderPhotoSlot = (photo: string | null, index: number) => {
        const isFirst = index === 0;

        return (
            <TouchableOpacity
                key={index}
                style={[
                    styles.photoSlot,
                    isFirst && styles.photoSlotLarge,
                    photo && styles.photoSlotFilled,
                ]}
                onPress={() => (photo ? removePhoto(index) : pickImage(index))}
                activeOpacity={0.7}
            >
                {photo ? (
                    <>
                        <Image source={{ uri: photo }} style={styles.photo} />
                        <View style={styles.photoOverlay}>
                            <View style={styles.removeButton}>
                                <Ionicons name="close" size={16} color="#fff" />
                            </View>
                        </View>
                        {isFirst && (
                            <View style={styles.primaryBadge}>
                                <Ionicons name="star" size={12} color="#fff" />
                                <Text style={styles.primaryText}>Primary</Text>
                            </View>
                        )}
                    </>
                ) : (
                    <View style={styles.emptySlot}>
                        <View style={styles.addIconContainer}>
                            <Ionicons name="add" size={32} color="#FF6A13" />
                        </View>
                        {isFirst && (
                            <Text style={styles.addPhotoText}>
                                Add your best photo
                            </Text>
                        )}
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const uploadedCount = photos.filter((p) => p !== null).length;

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add Photos</Text>
                <TouchableOpacity>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Info Section */}
                <View style={styles.infoSection}>
                    <Text style={styles.title}>Add Your Best Photos</Text>
                    <Text style={styles.subtitle}>
                        Upload at least 2 photos to get started. Your first
                        photo will be your profile picture.
                    </Text>

                    {/* Photo Counter */}
                    <View style={styles.counterContainer}>
                        <View style={styles.counterBar}>
                            <View
                                style={[
                                    styles.counterFill,
                                    { width: `${(uploadedCount / 6) * 100}%` },
                                ]}
                            />
                        </View>
                        <Text style={styles.counterText}>
                            {uploadedCount} of 6 photos
                        </Text>
                    </View>
                </View>

                {/* Photo Grid */}
                <View style={styles.photoGrid}>
                    {/* First Photo (Large) */}
                    <View style={styles.largePhotoContainer}>
                        {renderPhotoSlot(photos[0], 0)}
                    </View>

                    {/* Remaining Photos (Grid) */}
                    <View style={styles.smallPhotosGrid}>
                        {photos
                            .slice(1)
                            .map((photo, idx) =>
                                renderPhotoSlot(photo, idx + 1)
                            )}
                    </View>
                </View>

                {/* Tips Section */}
                <View style={styles.tipsSection}>
                    <Text style={styles.tipsTitle}>Photo Tips</Text>
                    <View style={styles.tipItem}>
                        <Ionicons
                            name="checkmark-circle"
                            size={20}
                            color="#10B981"
                        />
                        <Text style={styles.tipText}>
                            Show your face clearly
                        </Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Ionicons
                            name="checkmark-circle"
                            size={20}
                            color="#10B981"
                        />
                        <Text style={styles.tipText}>
                            Include gym/workout photos
                        </Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Ionicons
                            name="checkmark-circle"
                            size={20}
                            color="#10B981"
                        />
                        <Text style={styles.tipText}>
                            Be yourself and smile!
                        </Text>
                    </View>
                    <View style={styles.tipItem}>
                        <Ionicons
                            name="close-circle"
                            size={20}
                            color="#EF4444"
                        />
                        <Text style={styles.tipText}>
                            Avoid group photos as your first pic
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Continue Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.continueButton,
                        uploadedCount < 2 && styles.continueButtonDisabled,
                    ]}
                    onPress={handleContinue}
                    disabled={uploadedCount < 2}
                >
                    {uploading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.continueButtonText}>
                            Continue ({uploadedCount}/6)
                        </Text>
                    )}
                </TouchableOpacity>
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
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F3F4F6",
    },
    backButton: {
        width: 40,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#000",
    },
    skipText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#FF6A13",
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    infoSection: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#000",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: "#6B7280",
        lineHeight: 22,
        marginBottom: 20,
    },
    counterContainer: {
        marginTop: 8,
    },
    counterBar: {
        height: 6,
        backgroundColor: "#E5E7EB",
        borderRadius: 3,
        overflow: "hidden",
        marginBottom: 8,
    },
    counterFill: {
        height: "100%",
        backgroundColor: "#FF6A13",
        borderRadius: 3,
    },
    counterText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#6B7280",
    },
    photoGrid: {
        paddingHorizontal: 20,
    },
    largePhotoContainer: {
        marginBottom: 12,
    },
    smallPhotosGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
    },
    photoSlot: {
        width: PHOTO_SIZE,
        height: PHOTO_SIZE,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#F9FAFB",
        borderWidth: 2,
        borderColor: "#E5E7EB",
        borderStyle: "dashed",
    },
    photoSlotLarge: {
        width: width - 40,
        height: (width - 40) * 1.2,
    },
    photoSlotFilled: {
        borderStyle: "solid",
        borderColor: "#FF6A13",
    },
    photo: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    photoOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "flex-start",
        alignItems: "flex-end",
        padding: 8,
    },
    removeButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "rgba(0,0,0,0.5)",
        alignItems: "center",
        justifyContent: "center",
    },
    primaryBadge: {
        position: "absolute",
        bottom: 12,
        left: 12,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FF6A13",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 4,
    },
    primaryText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#fff",
    },
    emptySlot: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
    },
    addIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#FFF5F0",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },
    addPhotoText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#6B7280",
        textAlign: "center",
    },
    tipsSection: {
        paddingHorizontal: 20,
        marginTop: 32,
    },
    tipsTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#000",
        marginBottom: 16,
    },
    tipItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 12,
    },
    tipText: {
        fontSize: 15,
        color: "#374151",
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: "#F3F4F6",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 5,
    },
    continueButton: {
        backgroundColor: "#FF6A13",
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#FF6A13",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    continueButtonDisabled: {
        backgroundColor: "#D1D5DB",
        shadowOpacity: 0,
    },
    continueButtonText: {
        fontSize: 17,
        fontWeight: "700",
        color: "#fff",
    },
});
