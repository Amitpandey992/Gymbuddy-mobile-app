import { toastConfig } from "@/components/ToastConfig";
import { AuthProvider } from "@/context/authContext";
import { Stack } from "expo-router";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

export default function RootLayout() {
    return (
        <AuthProvider>
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="index" />
                <Stack.Screen name="login" />
                <Stack.Screen name="welcome" />
                <Stack.Screen name="signup" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="enableLocation" />
                <Stack.Screen name="fitnessGoals" />
                <Stack.Screen name="profileSetup" />
                <Stack.Screen name="chatScreen" />
                <Stack.Screen name="settings" />
                <Stack.Screen name="editProfile" />
                <Stack.Screen name="messages" />
                <Stack.Screen name="onboarding" />
                <Stack.Screen name="email-verified" /> 
                <Stack.Screen name="phoneAuth" />
                <Stack.Screen name="photoUpload" />
            </Stack>
            <Toast config={toastConfig} />
        </AuthProvider>
    );
}
