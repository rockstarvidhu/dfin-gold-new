import { View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { DARK_RED_FONT_COLOR, RED_BG } from "@/constants"; // Assuming RED_BG is defined in your constants
import { useNavigation } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "@/config";
import Toast from "react-native-toast-message";

const Settings = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [alertSettings, setAlertSettings] = useState<any>();
  // State for the toggle buttons
  const [isVibrationEnabled, setIsVibrationEnabled] = useState(false);
  const [isRepeatEnabled, setIsRepeatEnabled] = useState(false);

  // Handlers for toggles
  const handleVibrationToggle = (value: boolean) => {
    setIsVibrationEnabled(value);

    let notificationProfile;
    if (value) {
      if (isRepeatEnabled) {
        notificationProfile = "custom-long-vibration";
      } else {
        notificationProfile = "default-vibration";
      }
    } else {
      if (isRepeatEnabled) {
        notificationProfile = "custom-no-vibration";
      } else {
        notificationProfile = "default";
      }
    }

    updateAlertSettings(notificationProfile);
  };

  const handleRepeatToggle = (value: boolean) => {
    setIsRepeatEnabled(value);

    let notificationProfile;
    if (value) {
      if (isVibrationEnabled) {
        notificationProfile = "custom-long-vibration";
      } else {
        notificationProfile = "custom-no-vibration";
      }
    } else {
      if (isVibrationEnabled) {
        notificationProfile = "default-vibration";
      } else {
        notificationProfile = "default";
      }
    }

    updateAlertSettings(notificationProfile);
  };

  // Function to fetch alert settings
  const fetchAlertSettings = async () => {
    try {
      // Read credentials directly from SecureStore
      const deviceId = await SecureStore.getItemAsync("device-id");
      const userId = await SecureStore.getItemAsync("user-id");

      if (!deviceId || !userId) {
        console.log("Missing credentials");
        return;
      }

      setIsLoading(true);

      // Encode deviceId to ensure it's safe for use in the URL
      const encodedDeviceId = encodeURIComponent(deviceId);

      // Make the API request
      const response = await fetch(
        `${API_URL}/alerts/settings?deviceId=${encodedDeviceId}&companyId=${userId}`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAlertSettings(data); // Update alert settings state
        if (data.notificationProfile == "custom-long-vibration") {
          setIsVibrationEnabled(true);
          setIsRepeatEnabled(true);
        } else if (data.notificationProfile == "custom-no-vibration") {
          setIsVibrationEnabled(false);
          setIsRepeatEnabled(true);
        } else if (data.notificationProfile == "default-vibration") {
          setIsVibrationEnabled(true);
          setIsRepeatEnabled(false);
        } else if (data.notificationProfile == "default") {
          setIsVibrationEnabled(false);
          setIsRepeatEnabled(false);
        }
      } else {
        console.error("Error or empty response:", {
          status: response.status,
          data,
        });
      }
    } catch (error) {
      console.error("Error fetching alert settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateAlertSettings = async (notificationProfile: string) => {
    try {
      // Read credentials directly from SecureStore
      const deviceId = await SecureStore.getItemAsync("device-id");
      const userId = await SecureStore.getItemAsync("user-id");

      if (!deviceId || !userId) {
        console.log("Missing credentials");
        return;
      }

      // Prepare the payload
      const payload = {
        companyId: userId,
        deviceId: deviceId,
        notificationProfile: notificationProfile,
      };

      // Make the POST request
      const response = await fetch(`${API_URL}/alerts/settings`, {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("Response:", data);

      if (response.ok) {
        // Toast.show({
        //   type: "success",
        //   text1: "Alert settings updated successfully.",
        //   text2: "",
        // });
        return data; // Return the response data if needed
      } else {
        console.error("Error updating alert settings:", {
          status: response.status,
          data,
        });
      }
    } catch (error) {
      console.error("Error in updateAlertSettings:", error);
    }
  };

  useEffect(() => {
    fetchAlertSettings();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      {/* Title Section */}
      <View style={styles.titleContainer}>
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>

        {/* Title Container */}
        <View style={styles.titleTextBox}>
          <Text style={styles.titleTextStyles}>Settings</Text>
        </View>
      </View>

      {/* Toggle Buttons Section */}
      <View style={styles.toggleContainer}>
        {/* Vibration Toggle */}
        <View style={styles.toggleRow}>
          <View style={styles.iconAndText}>
            <MaterialCommunityIcons name="vibrate" size={24} color="white" />
            <Text style={styles.toggleText}>Vibrations</Text>
          </View>

          <Switch
            value={isVibrationEnabled}
            onValueChange={handleVibrationToggle}
            trackColor={{ false: "#767577", true: DARK_RED_FONT_COLOR }}
            thumbColor="#ffffff"
            style={styles.switchStyle}
          />
        </View>

        {/* Repeat Toggle */}
        <View style={styles.toggleRow}>
          <View style={styles.iconAndText}>
            <Ionicons name="repeat-outline" size={24} color="white" />

            <Text style={styles.toggleText}>Repeat</Text>
          </View>
          <Switch
            value={isRepeatEnabled}
            onValueChange={handleRepeatToggle}
            trackColor={{ false: "#767577", true: DARK_RED_FONT_COLOR }}
            thumbColor="#ffffff"
            style={styles.switchStyle}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: RED_BG,
    paddingHorizontal: 25,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 25,
    justifyContent: "center", // Centers the title
  },
  backButton: {
    position: "absolute",
    left: -4, // Ensure the back button stays to the left
  },
  titleTextBox: {
    flex: 1,
    alignItems: "center",
  },
  titleTextStyles: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  toggleContainer: {
    marginTop: 20,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  iconAndText: {
    flexDirection: "row",
    alignItems: "center",
  },
  toggleText: {
    fontSize: 16,
    fontFamily: "Manrope-Regular",
    color: "#FFFFFF",
    marginLeft: 10, // Space between icon and text
  },
  switchStyle: {
    transform: [{ scaleX: 1 }],
    width: 100,
  },
});

export default Settings;
