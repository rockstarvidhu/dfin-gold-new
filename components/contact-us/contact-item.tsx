import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import React, { useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { Linking } from "react-native";
import { CARD_BACKGROUND_COLOR, CARD_BORDER_COLOR } from "../../constants";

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
          const canOpen = await Linking.canOpenURL(
            `whatsapp://send?text=hello&phone=${value}`
          );

          if (canOpen) {
            Linking.openURL(`whatsapp://send?text=hello&phone=${value}`);
          } else {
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
          <FontAwesome name="phone" size={25} color="#000000" />
        ) : type == "chat" ? (
          <FontAwesome name="whatsapp" size={24} color="black" />
        ) : type == "mail" ? (
          <Entypo name="mail" size={24} color="black" />
        ) : (
          <Entypo name="location-pin" size={24} color="black" />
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
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderRadius: 9,
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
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
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  textTitle: {
    fontSize: 14,
    fontFamily: "OpenSans-Bold",
    color: "#FFFFFF",
  },
  viewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  textSubTitle: {
    fontSize: 12,
    fontFamily: "OpenSans-Regular",
    color: "#FFFFFF",
  },
});

export default ContactItem;
