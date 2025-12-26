import { auth } from "@/config/firebaseConfig";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { useEffect } from "react";

export function useGoogleAuth() {
    useEffect(() => {
        // Configure Google Sign-In
        GoogleSignin.configure({
            webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_ID!, // This is your Web Client ID from Firebase
            offlineAccess: true,
        });
    }, []);

    const handleGoogleAuth = async () => {
        try {
            // Check if device supports Google Play Services
            await GoogleSignin.hasPlayServices({
                showPlayServicesUpdateDialog: true,
            });

            // Sign in with Google
            const userInfo = await GoogleSignin.signIn();

            // Get the ID token
            const idToken = userInfo.data?.idToken;

            if (!idToken) {
                console.error("No ID token received");
            }

            // Create Firebase credential
            const credential = GoogleAuthProvider.credential(idToken);

            // Sign in to Firebase
            const result = await signInWithCredential(auth, credential);

            console.log("Successfully signed in:", result.user.email);
            return result;
        } catch (error: any) {
            console.error("Google Sign-In Error:", error);

            if (error.code === "sign_in_cancelled") {
                console.error("User cancelled the sign-in");
            } else if (error.code === "in_progress") {
                console.error("Sign-in is already in progress");
            } else if (error.code === "play_services_not_available") {
                console.error("Google Play Services not available");
            }

            return null;
        }
    };

    const signOut = async () => {
        try {
            await GoogleSignin.signOut();
            await auth.signOut();
        } catch (error) {
            console.error("Sign out error:", error);
        }
    };

    return { handleGoogleAuth, signOut };
}
