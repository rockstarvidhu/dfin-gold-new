import { View, Text, Image } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState, memo } from "react"; // Import memo
import * as SecureStore from "expo-secure-store";
import { AntDesign, Feather } from "@expo/vector-icons";
import { getFormattedDateAndTime } from "@/services/getFormattedTime";

interface HeaderProps {
  showDates?: boolean; // Optional prop to conditionally show date and time
}

const LogoHeader: React.FC<HeaderProps> = ({ showDates = false }) => {
  const [logoUri, setLogoUri] = useState<string | undefined>(undefined);
  const [companyName, setCompanyName] = useState<string | undefined>();

  useEffect(() => {
    loadDataFromStorage();
  }, []);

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

  const { dayOfWeek, fullDate, formattedTime } = getFormattedDateAndTime();

  return (
    <View style={styles.mainContainer}>
      {showDates && (
        <>
          <View style={styles.sideContainer}>
            <Feather name="clock" size={29} color="#FFCB84" />
            <Text
              style={{
                fontSize: 14,
                fontFamily: "Manrope-Bold",
                color: "#FFCB84",
                // marginTop: 2,
              }}
            >
              {formattedTime}
            </Text>
          </View>

          <View style={styles.centerContainer}>
            {/* //TODO - update proper logo here */}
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
                // marginTop: 2,
              }}
            >
              {fullDate}
            </Text>
            <Text
              style={{
                fontSize: 9,
                fontFamily: "Manrope-Medium",
                color: "#FFCB84",
                // marginTop: 2,
              }}
            >
              {dayOfWeek}
            </Text>
          </View>
        </>
      )}

      {!showDates && (
        <View style={styles.centerContainer}>
          {/* //TODO - update proper logo here */}
          <Image
            source={require("../../assets/dfin-white.png")} // Local image path
            style={styles.image} // Add the style you need for the image
            resizeMode="contain"
          />
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    // backgroundColor: "yellow",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // Ensures side items go to edges
    width: "100%",
    position: "relative", // Allows absolute positioning of the logo
    // marginBottom: 50,
  },
  sideContainer: {
    // flex: 1, // Ensures both side elements are pushed outward
    alignItems: "center",
  },
  centerContainer: {
    position: "absolute", // Positions the logo exactly in the center
    left: "50%",
    transform: [{ translateX: -59 / 2 }], // Adjust for logo width (50px / 2)
    alignItems: "center",
  },
  image: {
    height: 93,
    width: 59,
  },
});

export default memo(LogoHeader);
