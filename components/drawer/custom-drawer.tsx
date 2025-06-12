import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Link, router, useFocusEffect } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  PRIMARY_TEXT_COLOR,
} from "../../constants";
import DrawerSingleItem from "./drawer-item";
import LiveRate from "../home/logo-header";
import { Api } from "../../api/api";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "../../config";
// import { toast } from "@backpackapp-io/react-native-toast";
import { AntDesign } from "@expo/vector-icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import Toast from "react-native-toast-message";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

// Define the ref interface
export interface CustomDrawerContentRef {
  getUserDetail: () => Promise<void>;
}

const CustomDrawerContent = forwardRef<CustomDrawerContentRef, any>(
  (props, ref) => {
    // Create a new instance of the Api service
    const apiService = new Api();

    // Define the logout function
    const logout = async () => {
      console.log("🔴 Logout initiated");

      // Always clear storage first - this ensures logout happens regardless of API
      try {
        console.log("🔴 Clearing user data from storage...");
        await SecureStore.deleteItemAsync("user-id");
        await SecureStore.deleteItemAsync("user-data");
        console.log("✅ User data cleared from storage");
      } catch (storageError) {
        console.error("❌ Error clearing storage:", storageError);
        // Continue with logout even if storage clearing fails
      }

      // Try to call logout API (but don't depend on it for actual logout)
      try {
        const deviceId: any = await SecureStore.getItemAsync("device-id");

        if (deviceId) {
          const payload = { deviceId: deviceId };
          console.log("🔴 Calling logout API...");

          await apiService.auth.authControllerLogoutMobile(payload, {
            baseUrl: API_URL,
            format: "json",
          });
          console.log("✅ Logout API call successful");
        }
      } catch (apiError) {
        console.error("❌ Logout API failed (but continuing with logout):", apiError);
        // Don't show error toast - user is still logged out locally
      }

      // Always show success message and redirect
      setTimeout(() => {
        Toast.show({
          type: "success",
          text1: "Logout successful.",
          text2: "See you soon!",
        });
      }, 500);

      console.log("🔴 Redirecting to login page...");
      // Always redirect to login page
      router.replace("/login");
    };

    const [primaryColor, setPrimaryColor] = useState<string>("");
    const [secondaryColor, setSecondaryColor] = useState<string>("");

    useEffect(() => {
      // Load data from AsyncStorage when the component mounts
      loadDataFromStorage();
    }, []);

    const loadDataFromStorage = async () => {
      try {
        // Retrieve company name and logo URI from AsyncStorage
        const userDataString = await SecureStore.getItemAsync("user-data");
        if (userDataString) {
          const userData = await JSON.parse(userDataString);

          setPrimaryColor(userData?.color?.primary);
          setSecondaryColor(userData?.color?.secondary);
        }
      } catch (error) {
        console.error("Error loading data from AsyncStorage:", error);
      }
    };

    // Function to get user company info
    const getUserDetail = async () => {
      console.log("getUserDetail called");
      try {
        // Get user ID from secure storage
        const userId = await SecureStore.getItemAsync("user-id");

        if (!userId) {
          console.log("User ID not found in secure storage");
          return;
        }

        // Make the GET request to fetch company info
        const response = await fetch(
          `${API_URL}/users/company-info/${userId}`,
          {
            method: "GET",
            headers: {
              accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        console.log("Company info fetched successfully");
        await SecureStore.setItemAsync("user-data", JSON.stringify(data));
      } catch (error) {
        console.error("Error fetching company info:", error);
      }
    };

    // Expose the getUserDetail function to the parent component via ref
    useImperativeHandle(ref, () => ({
      getUserDetail,
    }));

    useFocusEffect(
      React.useCallback(() => {
        getUserDetail();
        return () => {};
      }, [])
    );

    return (
      <DrawerContentScrollView
        {...props}
        style={styles.drawerContentScrollView}
      >
        <SafeAreaView>
          <View style={styles.safeAreaView}>
            <LiveRate />
            {/* <NovisLogo height={40} width={77} />
          <Text style={styles.liveRateHeaderText}>Novis Fintech FZC</Text> */}
          </View>
          <View style={styles.viewSpaceBetween}>
            <View>
              <Link
                href={"/root/home/home-index"}
                style={styles.linkStyle}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem title={"Live Rates"} iconName={"bar-graph"} />
              </Link>

              <View style={styles.borderLine}></View>
              <Link
                style={styles.linkStyle}
                href={"/root/home/rate-alert"}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem title={"Rate Alert"} iconName={"sound"} />
              </Link>
              <View style={[styles.borderLine]}></View>
              <Link
                style={styles.linkStyle}
                href={"/root/notifications"}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem
                  title={"Notification"}
                  iconName={"notification"}
                />
              </Link>
              <View style={styles.borderLine}></View>
              <Link
                style={styles.linkStyle}
                href={"/root/news"}
                // href={"/root/news"}
                onPress={() => {
                  props.navigation.navigate("news");
                  props.navigation.closeDrawer();
                }}
              >
                <DrawerSingleItem title={"News"} iconName={"news"} />
              </Link>
              <View style={[styles.borderLine]}></View>

              <Link
                style={styles.linkStyle}
                href={"/root/bank-details"}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem
                  title={"Bank Details"}
                  iconName={"open-book"}
                />
              </Link>

              <View style={[styles.borderLine]}></View>
              <Link
                style={styles.linkStyle}
                href={"/root/home/contact-us"}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem title={"Contact Us"} iconName={"users"} />
              </Link>
              <View style={[styles.borderLine]}></View>
              <Link
                style={styles.linkStyle}
                href={"/root/about-us"}
                onPress={() => props.navigation.closeDrawer()}
              >
                <DrawerSingleItem
                  title={"About Us"}
                  iconName={"info-with-circle"}
                />
              </Link>

              <View style={[styles.borderLine]}></View>
              <TouchableOpacity
                style={[
                  styles.setAlertBtn,
                  {
                    backgroundColor: primaryColor,
                    marginBottom: 10,
                  },
                ]}
                onPress={() => {
                  logout();
                }}
              >
                <Text
                  style={[styles.setAlertBtnText, { color: secondaryColor }]}
                >
                  Logout
                </Text>
                <MaterialIcons name="logout" size={18} color={secondaryColor} />
                {/* <AntDesign name="logout" size={18} color={secondaryColor} /> */}
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </DrawerContentScrollView>
    );
  }
);

const styles = StyleSheet.create({
  drawerContentScrollView: {
    flex: 1,
    backgroundColor: "#500000", // CARD_BACKGROUND_COLOR,
    borderColor: "#500000",
    // borderWidth: 0.4,
    zIndex: 1,
    // borderRadius: 15,
    // borderBottomLeftRadius: 20,
    // borderTopLeftRadius: 20,

    //borderTopRightRadius: 20,
  },
  safeAreaView: {
    // height: "15%",
    // flex: 1,
    justifyContent: "flex-end",
    marginTop: 40,
    marginBottom: 40,
    // height: 90,
    // alignItems: "center",
  },
  viewSpaceBetween: {
    justifyContent: "space-between",
    flex: 1,
    paddingTop: 30,
  },
  linkStyle: {
    color: "white",
    marginHorizontal: 40,
    marginTop: 15,
    marginLeft: 55,
    // backgroundColor: "red",
    paddingVertical: 5,
  },
  viewBottom: {
    paddingBottom: 20,
    marginLeft: 20,
    marginTop: 30,
  },
  touchableOpacity: {
    color: "white",
    marginVertical: 20,
    alignSelf: "flex-start",
    marginLeft: 20,
  },
  container: {
    flexDirection: "column",
    height: "12%",

    paddingHorizontal: 8,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  liveRateHeaderText: {
    fontFamily: "Nunito-Bold",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 12,
  },
  dateText: {
    fontFamily: "Nunito-Medium",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 13,
    marginTop: 2,
  },
  borderLine: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: StyleSheet.hairlineWidth,
    marginTop: 17,
    marginLeft: 40,
    marginRight: 40,
    backgroundColor: "#858585",
    opacity: 0.5,
  },
  logOutBorder: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 0.5,
    width: "85%",

    backgroundColor: "#858585",
    opacity: 0.5,
  },
  setAlertBtn: {
    height: 45,
    // backgroundColor: "#008EFF",
    marginTop: 17,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 7,
    marginLeft: 40,
    marginRight: 40,
    flexDirection: "row",
  },
  setAlertBtnText: {
    fontFamily: "OpenSans-SemiBold",
    fontSize: 14,
    // color: "#FFFFFF",
    marginRight: 10,
  },
});

export default CustomDrawerContent;
