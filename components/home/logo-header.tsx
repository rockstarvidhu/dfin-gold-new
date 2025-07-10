import { View, Text, Image, Modal, TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState, memo } from "react"; // Import memo
import * as SecureStore from "expo-secure-store";
import { AntDesign, Feather } from "@expo/vector-icons";
import { getFormattedDateAndTime } from "@/services/getFormattedTime";
import { DARK_RED_FONT_COLOR, PRICE_CHART_COLOR } from "@/constants";
import { router } from "expo-router";
import { API_URL } from "@/config";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

interface HeaderProps {
  showDates?: boolean; // Optional prop to conditionally show date and time
  showSettings?: boolean; // Optional prop to conditionally show settings button
  refresh?: number;
}

const LogoHeader: React.FC<HeaderProps> = ({
  showDates = false,
  showSettings = false,
  refresh = 0,
}) => {
  const [logoUri, setLogoUri] = useState<string | undefined>(undefined);
  const [companyName, setCompanyName] = useState<string | undefined>();
  const [dropdownVisible, setDropdownVisible] = useState(false); // State for dropdown visibility
  const [dropdownPosition, setDropdownPosition] = useState({ x: 0, y: 0 }); // Position of the dropdown

  // State for live date and time
  const [dateTime, setDateTime] = useState(getFormattedDateAndTime());

  useEffect(() => {
    // loadDataFromStorage();
    getUserDetail();

    // Set up an interval to update the time every minute
    const interval = setInterval(() => {
      setDateTime(getFormattedDateAndTime());
    }, 5000); // 60000ms = 1 minute

    // Cleanup the interval when the component unmounts
    return () => clearInterval(interval);
  }, [refresh]);

  // Function to get user company info
  const getUserDetail = async () => {
    try {
      // Get user ID from secure storage
      const userId = await SecureStore.getItemAsync("user-id");

      if (!userId) {
        return;
      }

      // Make the GET request to fetch company info
      const response = await fetch(`${API_URL}/users/company-info/${userId}`, {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      setLogoUri(data?.logo);
      setCompanyName(data?.companyName);
    } catch (error) {
      console.error("Error fetching company info:", error);
    }
  };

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

  const handleSettingsPress = () => {
    setDropdownVisible(false); // Close the dropdown
    router.push("/root/(tabs)/settings");
    // Navigate to the settings screen or perform any action here
  };

  const showDropdown = (event: any) => {
    // Get the position of the 3-dot button
    const { pageX, pageY } = event.nativeEvent;
    setDropdownPosition({ x: pageX, y: pageY });
    setDropdownVisible(true);
  };

  return (
    <View style={styles.mainContainer}>
      {showDates && (
        <>
          <View style={styles.sideContainer}>
            <Image
              source={require("../../assets/uae-flag.png")}
              style={styles.flagImage}
              resizeMode="contain"
            />
            <Text
              style={{
                fontSize: 12,
                fontFamily: "Manrope-Bold",
                color: "#FFCB84",
                marginTop: 4, // Add space between flag and time
              }}
            >
              {dateTime.formattedTime}
            </Text>
          </View>

          <View style={styles.centerContainer}>
            <Image
              source={{ uri: logoUri }} // Local image path
              style={styles.image} // Add the style you need for the image
              resizeMode="contain"
            />
          </View>

          <View style={styles.sideContainer}>
            <AntDesign
              name="calendar"
              size={28}
              color="#FFCB84"
              style={
                {
                  // marginTop: 20,
                }
              }
            />
            <Text
              style={{
                fontSize: 11,
                fontFamily: "Manrope-Bold",
                color: "#FFCB84",
              }}
            >
              {dateTime.fullDate}
            </Text>
            <Text
              style={{
                fontSize: 10, // Increased from 8 to 10
                fontFamily: "Manrope-Medium",
                color: "#FFCB84",
              }}
            >
              {dateTime.dayOfWeek}
            </Text>
          </View>
        </>
      )}

      {!showDates && (
        <>
          {/* Centered Logo */}
          <View style={styles.centerContainer}>
            <Image
              source={{ uri: logoUri }} // Local image path
              style={styles.image} // Add the style you need for the image
              resizeMode="contain"
            />
          </View>
          {showSettings && (
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={(event) => showDropdown(event)}
            >
              <Feather name="more-vertical" size={24} color="#FFCB84" />
            </TouchableOpacity>
          )}

          {/* 3-dot dropdown button on the right */}
        </>
      )}

      {/* Dropdown Modal */}
      <Modal
        transparent={true}
        visible={dropdownVisible}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setDropdownVisible(false)}
        >
          <View
            style={[
              styles.dropdownMenu,
              {
                position: "absolute",
                top: dropdownPosition.y + -10, // Position dropdown below the button
                left: dropdownPosition.x - 110, // Adjust to align dropdown properly
              },
            ]}
          >
            <TouchableOpacity onPress={handleSettingsPress}>
              <Text style={styles.dropdownItem}>Settings</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    position: "relative",
    // Removed justifyContent: "space-between" to allow center flex
  },
  sideContainer: {
    alignItems: "center",
    width: 56, // Reduced width for side containers
    zIndex: 2,
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    height: 76, // Slightly reduced height to minimize bottom space
  },
  image: {
    width: "100%",
    height: "100%",
    maxWidth: 200, // Slightly reduced max width
    maxHeight: 80, // Match the header height
    // Removed aspectRatio and marginTop
    resizeMode: "contain",
    marginBottom: -2, // Slightly reduce bottom padding
  },
  flagImage: {
    height: 35,
    width: 28,
    borderRadius: 4, // Optional: adds rounded corners to the flag
  },
  dropdownButton: {
    position: "absolute",
    right: 10, // Align the button to the rightmost side
  },
  modalOverlay: {
    flex: 1,
    // backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
  },
  dropdownMenu: {
    backgroundColor: PRICE_CHART_COLOR,
    borderRadius: 8,
    paddingVertical: 2,
    paddingHorizontal: 10,
    width: 126,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  dropdownItem: {
    fontSize: 14,
    fontFamily: "Manrope-Medium",
    color: DARK_RED_FONT_COLOR,
    paddingVertical: 10,
  },
});

// export default memo(LogoHeader);
export default LogoHeader;
