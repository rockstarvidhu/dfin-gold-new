import { Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";
import { Api } from "../../api/api";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const API_URL = "https://api.novisgold.com"; // Add API_URL constant

const LogoutBtn = () => {
  const apiService = new Api();

  const logout = async () => {
    console.log("🔴 Logout initiated from LogoutBtn");

    // Always clear storage first - this ensures logout happens regardless of API
    try {
      console.log("🔴 Clearing user data from storage...");
      await SecureStore.deleteItemAsync("user-id");
      await SecureStore.deleteItemAsync("user-data");
      console.log("✅ User data cleared from storage");
    } catch (storageError) {
      console.error("❌ Error clearing storage:", storageError);
      // Continue with logout even if storage clearing fails
    }

    // Try to call logout API (but don't depend on it for actual logout)
    try {
      const deviceId: any = await SecureStore.getItemAsync("device-id");

      if (deviceId) {
        const payload = { deviceId: deviceId };
        console.log("🔴 Calling logout API...");

        await apiService.auth.authControllerLogoutMobile(payload, {
          baseUrl: API_URL,
          format: "json",
        });
        console.log("✅ Logout API call successful");
      }
    } catch (apiError) {
      console.error("❌ Logout API failed (but continuing with logout):", apiError);
      // Don't show error toast - user is still logged out locally
    }

    // Always show success message and redirect
    setTimeout(() => {
      Toast.show({
        type: "success",
        text1: "Logout successful.",
        text2: "See you soon!",
      });
    }, 500);

    console.log("🔴 Redirecting to login page...");
    // Always redirect to login page
    router.replace("/login");
  };

  return (
    <TouchableOpacity style={styles.logoutButton} onPress={logout}>
      <Text style={styles.logoutText}>Logout</Text>
      <MaterialIcons name="logout" size={18} color="#fff" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#dc3545",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default LogoutBtn;
