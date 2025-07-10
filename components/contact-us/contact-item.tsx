import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import React, { useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { Linking } from "react-native";
import {
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  DARK_RED_FONT_COLOR,
  PRICE_CHART_COLOR,
} from "../../constants";

interface ContactUsProps {
  title: any; // Define the type of title
  value: any;
  isShown: any;
  subTitle: any; // Define the type of iconName
  type: string;
  handleClick?(): void;
}
const ContactItem: React.FC<ContactUsProps> = ({
  title,
  value,
  isShown,
  subTitle,
  type,
  handleClick,
}) => {
  return (
    <TouchableOpacity
      disabled={!isShown}
      style={styles.touchableOpacity}
      onPress={async () => {
        if (type === "call") {
          Linking.openURL(`tel:${value}`);
        } else if (type === "chat") {
          // Format phone number to ensure it works with WhatsApp
          const formattedPhone = String(value || '').replace(/[^\d]/g, '');
          const whatsappUrl = `whatsapp://send?text=hello&phone=${formattedPhone}`;
          let canOpen
          
          try {
            canOpen = await Linking.canOpenURL(whatsappUrl);
            console.log("WhatsApp availability:", canOpen);
          } catch (error) {
            console.error("Error checking WhatsApp:", error);
            canOpen = false;
          }

          console.log("canOpen", canOpen)
          if (canOpen) {
            console.log(value)
            Linking.openURL(`whatsapp://send?text=hello&phone=${value}`);
          } else {
            console.log("isue")
            // Customized alert
            Alert.alert(
              "WhatsApp Not Available",
              "The WhatsApp app is not installed on your device.",
              [{ text: "OK", onPress: () => console.log("OK Pressed") }],
              { cancelable: false }
            );
          }
        } else if (type === "mail") {
          Linking.openURL(`mailto:${value}`);
        } else {
          handleClick && handleClick();
        }
      }}
    >
      {!isShown && <View style={styles.absoluteFillObject}></View>}
      <View style={styles.viewIcon}>
        {type == "call" ? (
          <FontAwesome name="phone" size={25} color="#C62127" />
        ) : type == "chat" ? (
          <FontAwesome name="whatsapp" size={24} color="#C62127" />
        ) : type == "mail" ? (
          <Entypo name="mail" size={24} color="#C62127" />
        ) : (
          <Entypo name="location-pin" size={24} color="#C62127" />
        )}
      </View>
      <Text style={styles.textTitle}>{title}</Text>
      <View style={styles.viewRow}>
        <Text style={styles.textSubTitle}>{subTitle}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchableOpacity: {
    height: 140,
    width: "48%",
    backgroundColor: "#FFF6F6",
    borderRadius: 9,
    // borderWidth: 0.4,
    // borderColor: CARD_BORDER_COLOR,
    padding: 20,
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },
  absoluteFillObject: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  viewIcon: {
    width: 44,
    height: 44,
    borderRadius: 44,
    backgroundColor: PRICE_CHART_COLOR,
    justifyContent: "center",
    alignItems: "center",
  },
  textTitle: {
    fontSize: 14,
    fontFamily: "Manrope-Bold",
    color: DARK_RED_FONT_COLOR,
  },
  viewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  textSubTitle: {
    fontSize: 10,
    fontFamily: "Manrope-Regular",
    color: DARK_RED_FONT_COLOR,
    textAlign: "center",
  },
});

export default ContactItem;
