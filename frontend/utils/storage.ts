import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

export const saveToken = async (token: string) => {
    await AsyncStorage.setItem("accessToken", token);
};

export const getSavedToken = async () => {
    return AsyncStorage.getItem("accessToken");
};

export const clearToken = async () => {
    await AsyncStorage.removeItem("accessToken");
};

export const saveRefreshToken = async (refreshToken: string) => {
    await SecureStore.setItemAsync("refreshToken", refreshToken);
};

export const getRefreshToken = async () => {
    return SecureStore.getItemAsync("refreshToken");
};
