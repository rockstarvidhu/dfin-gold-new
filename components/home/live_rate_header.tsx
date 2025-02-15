import { View, Text, Image } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState, memo } from "react"; // Import memo
import { PRIMARY_TEXT_COLOR } from "../../constants";
import * as SecureStore from "expo-secure-store";
import { AntDesign, Feather } from "@expo/vector-icons";

const LiveRate = () => {
  const [logoUri, setLogoUri] = useState<string | undefined>(undefined);
  const [companyName, setCompanyName] = useState<string | undefined>();

  useEffect(() => {
    loadDataFromStorage();
  }, []);

  useEffect(() => {
    console.log("LiveRate useEffect", logoUri, companyName);
  }, [logoUri, companyName]);

  const loadDataFromStorage = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync("user-data");
      if (userDataString) {
        const userData = JSON.parse(userDataString);
      }
    } catch (error) {
      console.error("Error loading data from AsyncStorage:", error);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.sideContainer}>
        <Feather name="clock" size={29} color="#FFCB84" />
        <Text
          style={{
            fontSize: 14,
            fontFamily: "Manrope-Bold",
            color: "#FFCB84",
            marginTop: 2,
          }}
        >
          10.08AM
        </Text>
      </View>

      <View style={styles.centerContainer}>
        <Image
          source={require("../../assets/dfin-white.png")} // Local image path
          style={styles.image} // Add the style you need for the image
          resizeMode="contain"
        />
      </View>

      <View style={styles.sideContainer}>
        <AntDesign name="calendar" size={29} color="#FFCB84" />
        <Text
          style={{
            fontSize: 12,
            fontFamily: "Manrope-Bold",
            color: "#FFCB84",
            marginTop: 2,
          }}
        >
          20 Feb 2025
        </Text>
        <Text
          style={{
            fontSize: 9,
            fontFamily: "Manrope-Medium",
            color: "#FFCB84",
            // marginTop: 2,
          }}
        >
          MONDAY
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between", // Ensures side items are at the ends
    marginBottom: 30,
    // backgroundColor: "green",
    width: "100%", // Ensures the parent container fills the screen
  },
  sideContainer: {
    flex: 1, // Allows the side containers to take up remaining space
    alignItems: "center", // Centers the side items
  },
  centerContainer: {
    flex: 2, // Ensures the center item takes more space
    alignItems: "center",
  },
  image: {
    height: 93,
    width: 50,
  },
  image2: {
    // flex: 1,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    // padding: 10,
    // height
  },
});

export default memo(LiveRate);
