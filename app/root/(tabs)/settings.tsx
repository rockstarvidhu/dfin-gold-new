import { View, Text, StyleSheet, TouchableOpacity, Switch } from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { DARK_RED_FONT_COLOR, RED_BG } from "@/constants"; // Assuming RED_BG is defined in your constants
import { useNavigation } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as SecureStore from "expo-secure-store";

const Settings = () => {
  const navigation = useNavigation();

  // State for the toggle buttons
  const [isVibrationEnabled, setIsVibrationEnabled] = useState(false);
  const [isRepeatEnabled, setIsRepeatEnabled] = useState(false);

  // Function to save a value to SecureStore
  const saveToSecureStore = async (key: string, value: string) => {
    try {
      await SecureStore.setItemAsync(key, value);
      console.log(`Saved ${key}: ${value}`);
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
    }
  };

  // Function to load values from SecureStore
  const loadFromSecureStore = async () => {
    try {
      const vibrationValue = await SecureStore.getItemAsync("vibrationEnabled");
      const repeatValue = await SecureStore.getItemAsync("repeatEnabled");

      if (vibrationValue !== null) {
        setIsVibrationEnabled(vibrationValue === "true");
      }
      if (repeatValue !== null) {
        setIsRepeatEnabled(repeatValue === "true");
      }
    } catch (error) {
      console.error("Error loading values from SecureStore:", error);
    }
  };

  // Load the initial values from SecureStore when the component mounts
  useEffect(() => {
    loadFromSecureStore();
  }, []);

  // Handlers for toggles
  const handleVibrationToggle = (value: boolean) => {
    setIsVibrationEnabled(value);
    saveToSecureStore("vibrationEnabled", value.toString());
  };

  const handleRepeatToggle = (value: boolean) => {
    setIsRepeatEnabled(value);
    saveToSecureStore("repeatEnabled", value.toString());
  };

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
    marginTop: 10,
    justifyContent: "center", // Centers the title
  },
  backButton: {
    position: "absolute",
    left: 5, // Ensure the back button stays to the left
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
