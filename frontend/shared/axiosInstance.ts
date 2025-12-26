import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { saveRefreshToken, saveToken } from "@/utils/storage";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// ======================
// REQUEST INTERCEPTOR
// ======================
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem("accessToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log("API Request:", config.method?.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        console.log("Request Error:", error);
        return Promise.reject(error);
    }
);

// ======================
// RESPONSE INTERCEPTOR
// ======================
api.interceptors.response.use(
    (response) => {
        console.log("API Response:", response.status, response.config.url);
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // If token expired → trigger refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                console.log("Access token expired — refreshing...");

                const refreshToken = await SecureStore.getItemAsync(
                    "refreshToken"
                );
                if (!refreshToken) {
                    console.log("No refresh token available — logging out");
                    return Promise.reject(error);
                }

                const refreshResponse = await axios.post(
                    `${API_BASE_URL}/api/auth/refresh-token`,
                    { refreshToken },
                    { headers: { "Content-Type": "application/json" } }
                );

                const {
                    accessToken: newAccessToken,
                    refreshToken: newRefreshToken,
                } = refreshResponse.data;

                // Save new tokens
                await saveToken(newAccessToken);
                await saveRefreshToken(newRefreshToken);

                // Update original request with new access token
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

                console.log("Token refreshed — retrying original request");

                return api(originalRequest);
            } catch (refreshError) {
                console.log("Refresh token failed:", refreshError);
                return Promise.reject(refreshError);
            }
        }

        // Other errors
        return Promise.reject(error);
    }
);
