import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import LiveRate from "../../../components/home/logo-header";
import { ScrollView } from "react-native-gesture-handler";
import * as SecureStore from "expo-secure-store";
import { ABOUT_US_CONSTANTS, RED_BG } from "../../../constants";
import { useNavigation } from "expo-router";

const AboutUs = () => {
  // Hook to navigate between screens
  const navigation = useNavigation();

  // State variable for about us data
  const [aboutUs, setAboutUs] = useState();

  // Asynchronous function to get about us data
  const getAboutUs = async () => {
    // Get user data from secure storage
    const userDetailsString = await SecureStore.getItemAsync("user-data");

    // Parse the user data string into an object
    const userData = JSON.parse(userDetailsString);

    // Set the about us data
    setAboutUs(userData?.aboutUs);
  };

  // Use effect hook to get about us data when the component mounts
  useEffect(() => {
    getAboutUs();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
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
          <Text style={styles.titleTextStyles}>{ABOUT_US_CONSTANTS.TITLE}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <LiveRate />

        {/* About Us text */}
        <Text style={styles.aboutContainer}>{aboutUs}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: RED_BG,
    paddingHorizontal: 25,
  },
  scrollViewContainer: {
    // paddingHorizontal: 25,
    paddingBottom: 50,
    marginTop: 20,
    alignItems: "center",
    paddingTop: 50,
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
  aboutContainer: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    marginTop: 80,
  },
});

export default AboutUs;
