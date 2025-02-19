import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Entypo } from "@expo/vector-icons";

interface DrawerSingleItemProps {
  title: any; // Define the type of title
  iconName: any; // Define the type of iconName
}

const DrawerSingleItem: React.FC<DrawerSingleItemProps> = ({
  title,
  iconName,
}) => {
  return (
    <View style={styles.viewStyle}>
      <Entypo name={iconName} size={19} color="#FFFFFF" />
      <Text style={styles.textStyle}>{title}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  viewStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  textStyle: {
    color: "white",
    marginLeft: 15,
    fontFamily: "Manrope-SemiBold",
    fontSize: 15,
  },
});
export default DrawerSingleItem;
