import { View, Text, Image } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState, memo } from "react"; // Import memo
import { PRIMARY_TEXT_COLOR } from "../../constants";
import * as SecureStore from "expo-secure-store";

const LiveRate = () => {
  const [logoUri, setLogoUri] = useState<string | undefined>(undefined);
  const [companyName, setCompanyName] = useState<string | undefined>();

  useEffect(() => {

    // Load data from AsyncStorage when the component mounts
    loadDataFromStorage();
  }, []);


  useEffect(() => {
    console.log("LiveRate useEffect", logoUri, companyName);
  },
    [logoUri, companyName]);

  const loadDataFromStorage = async () => {
    try {
      // Retrieve company name and logo URI from AsyncStorage
      const userDataString = await SecureStore.getItemAsync("user-data");
      if (userDataString) {
        const userData = await JSON.parse(userDataString);
      }
    } catch (error) {
      console.error("Error loading data from AsyncStorage:", error);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <Image
        source={{
          uri:
            logoUri,
          //"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1024px-React-icon.svg.png"
        }}
        style={{
          height: 40,
          width: 77,
        }}
        resizeMode="contain"
      />
      {/* <NovisLogo height={40} width={77} /> */}
      <Text style={styles.liveRateHeaderText}>{companyName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    // height: "12%",
    paddingHorizontal: 8,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  container: {
    flexDirection: "column",
    height: "12%",

    paddingHorizontal: 8,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  liveRateHeaderText: {
    fontFamily: "OpenSans-SemiBold",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 12,
    marginTop: 2,
  },
  dateText: {
    fontFamily: "Nunito-Medium",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 13,
    marginTop: 2,
  },
});

export default memo(LiveRate); // Wrap LiveRate with React.memo
