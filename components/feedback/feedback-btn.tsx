// FeedbackButton.js

import React from "react";
import { TouchableOpacity, Text, Linking, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
const FeedbackButton = () => {
  const handleFeedbackPress = () => {
    // Open the feedback website in the browser

    Linking.openURL("https://novis-webapp.dappgenie.io/contact-us");
  };

  return (
    <TouchableOpacity
      style={styles.touchableOpacity}
      onPress={handleFeedbackPress}
    >
      <MaterialIcons name="feedback" size={24} color="white" />
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  touchableOpacity: {
    position: "absolute",
    top: 100,
    right: 20,
    backgroundColor: "#008EFF",
    padding: 10,
    borderRadius: 10,
  },
});
export default FeedbackButton;
