import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { DARK_RED_FONT_COLOR } from "@/constants";

const BankItem: React.FC<void> = ({ fieldName, value, isHidden }) => {
  // Component to display a phone number with the middle part hidden
  const HiddenAccountNumber = ({ phoneNumber }) => {
    // If phoneNumber is not provided or is not a string, return null
    if (!phoneNumber || typeof phoneNumber !== "string") {
      return null; // or handle the error in a way that makes sense for your application
    }

    // Assuming the phone number is a string
    // Create a new string with the first 2 and last 2 digits of the phone number, and the middle part replaced with asterisks
    const hiddenNumber =
      phoneNumber.substring(0, 2) +
      "*********" +
      phoneNumber.substring(phoneNumber.length - 2);

    // Return a Text component with the hidden phone number
    return (
      <Text
        style={{
          fontSize: 13,
          color: "#C62127",
          fontFamily: "Manrope-Medium",
        }}
      >
        {hiddenNumber}
      </Text>
    );
  };

  return (
    <View style={styles.viewContainer}>
      <Text style={styles.textTitle}>{fieldName} </Text>
      {isHidden ? (
        <HiddenAccountNumber phoneNumber={value} />
      ) : (
        <Text style={styles.textValue}>{value}</Text>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  viewContainer: {
    width: "100%",
    alignItems: "center",
    flexDirection: "row",
  },
  textTitle: {
    fontSize: 16,
    fontFamily: "Manrope-Bold",
    width: "40%",
    color: "#C62127",
  },
  textValue: {
    fontSize: 16,
    fontFamily: "Manrope-Medium",
    color: "#C62127",
  },
});
export default BankItem;
