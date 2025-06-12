import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { GradientWrapper } from "../../components/layout/gradient-wrapper";
import { router } from "expo-router";
import { Api } from "../../api/api";
import * as Device from "expo-device";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "../../config";
import Toast from "react-native-toast-message";
import { toastConfig } from "../../config/toast-config";
import {
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  PRIMARY_BACKGROUND_COLOR,
  RED_THEME_COLOR,
  SECONDARY_COLOR,
  YELLOW_COLOR,
} from "../../constants";

const Login = () => {
  const [isSubmitBtnActive, changeBtnStats] = useState(false);
  const [companyCode, setCompanyCode] = useState("");
  const apiService = new Api();

  const [expoPushToken, setExpoPushToken] = useState("");
  const [isGuestLoading, setIsGuestLoading] = useState(false);
  const [isContinueLoading, setIsContinueLoading] = useState(false);

  // Function to get device ID
  const getDeviceId = async () => {
    const modelName = await Device.modelName;
    const osBuildId = await Device.osBuildId;
    // Combine model name and OS build ID to create a unique identifier
    return `${modelName}-${osBuildId}`;
  };

  // Function for guest login
  const guestLogin = async () => {
    console.log("🔵 Go to Dfin button clicked!");
    setIsGuestLoading(true);

    try {
      // Get device ID using expo-device
      const deviceId = await SecureStore.getItemAsync("device-id") ?? "dd"
      console.log("🔵 Device ID from SecureStore:", deviceId);

      // const deviceId = "ExponentPushToken[Sd3H8rOgJDs-EKfHlYpSAm]";
      //const deviceId = "ExponentPushToken[Sd3H8rOgJDs-EKfHlYpSAm]"
      setExpoPushToken(deviceId ?? "");

      if (!deviceId) {
        console.log("❌ No device ID found, returning early");
        Toast.show({
          type: "error",
          text1: "Device ID not found.",
          text2: "Please restart the app.",
        });
        return;
      }

    // Prepare the payload with the device ID
    const payload = {
      deviceId: deviceId,
    };
    console.log("🔵 Payload for guest login:", payload);
    console.log("🔵 API_URL:", API_URL);

    try {
      console.log("🔵 Making API request...");
      // Make the API request for mobile login
      const data: any = await apiService.auth.authControllerMobileLogin(
        payload,
        {
          baseUrl: API_URL,
          format: "json",
        }
      );
      console.log("✅ API response received:", data);

      // Convert the user data to a string
      const userDataString = JSON.stringify(data);

      // Store the user ID and user data in secure storage
      await SecureStore.setItemAsync("user-id", data?.id);
      await SecureStore.setItemAsync("user-data", userDataString);
      console.log("✅ User data stored successfully");

      setTimeout(() => {
        Toast.show({
          type: "success",
          text1: "Login successful.",
          text2: "Welcome back!",
        });
      }, 500);

        console.log("🔵 Navigating to home page...");
        // Replace the current route with the root route
        router.replace("/root/(tabs)/home/home-index");
      } catch (error) {
        console.error("❌ Guest login failed:", error);
        console.error("❌ Error details:", {
          message: error instanceof Error ? error.message : 'Unknown error',
          stack: error instanceof Error ? error.stack : undefined,
          fullError: error
        });

        Toast.show({
          type: "error",
          text1: "Unable to log in.",
          text2: "Please try again later.",
        });
      }
    } finally {
      setIsGuestLoading(false);
    }
  };

  // Function for login with company code
  const login = async () => {
    // Validate company code before proceeding
    if (!companyCode || companyCode.trim().length === 0) {
      Toast.show({
        type: "error",
        text1: "Company code required",
        text2: "Please enter your company reference code.",
      });
      return;
    }

    if (companyCode.trim().length <= 5) {
      Toast.show({
        type: "error",
        text1: "Invalid company code",
        text2: "Company code must be more than 5 characters.",
      });
      return;
    }

    setIsContinueLoading(true);

    try {
      // Get device ID using expo-device
      const deviceId = await SecureStore.getItemAsync("device-id")
      if (!deviceId) return;

      // Prepare the payload with the company code and device ID
      const payload = {
        companyCode: companyCode.trim(),
        deviceId: deviceId,
      };

      // Make the API request for mobile login
      const data: any = await apiService.auth.authControllerMobileLogin(
        payload,
        {
          baseUrl: API_URL,
          format: "json",
        }
      );

      // Convert the user data to a string
      const userDataString = JSON.stringify(data);

      // Store the user ID and user data in secure storage
      await SecureStore.setItemAsync("user-id", data?.id);
      await SecureStore.setItemAsync("user-data", userDataString);

      // Replace the current route with the root route
      router.replace("/root/home/home-index");

      // Show a success toast
      Toast.show({
        type: "success",
        text1: "Login successful.",
        text2: "Welcome back!",
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Login failed.",
        text2: "Please check your credentials.",
      });
    } finally {
      setIsContinueLoading(false);
    }
  };

  async function getDeviceId1() {
    const deviceId = await SecureStore.getItemAsync("device-id");
    if (!deviceId) return;
    setExpoPushToken(deviceId ?? "");
  }

  useEffect(() => {
    getDeviceId1();
  }, []);

  return (
    <GradientWrapper style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      <View style={styles.contentWrapper}>
        <Image
          source={require("../../assets/dfin-white.png")} // Local image path
          style={styles.image} // Add the style you need for the image
        />
        <View style={styles.secondContainer}>
          <Text style={styles.companyCodeText}>
            Enter company reference code
          </Text>
          <TextInput
            placeholder=""
            style={styles.input}
            value={companyCode}
            onChangeText={(text) => {
              setCompanyCode(text);
              if (text.length > 5) {
                changeBtnStats(true);
              } else {
                changeBtnStats(false);
              }
            }}
          />

          <View style={styles.btnContainer}>
            {isSubmitBtnActive ? (
              <TouchableOpacity
                style={styles.activeBtn}
                onPress={() => {
                  if (!isContinueLoading) {
                    login();
                  }
                }}
                disabled={isContinueLoading}
              >
                <View
                  style={[
                    styles.gradientBtn,
                    {
                      backgroundColor: YELLOW_COLOR,
                      opacity: isContinueLoading ? 0.7 : 1,
                    },
                  ]}
                >
                  {isContinueLoading ? (
                    <ActivityIndicator size="small" color="white" />
                  ) : (
                    <Text style={styles.continueText}>Continue</Text>
                  )}
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.inactiveBtn}
                onPress={() => {
                  if (!isContinueLoading) {
                    login();
                  }
                }}
                disabled={isContinueLoading}
              >
                {isContinueLoading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <Text style={styles.inactiveText}>Continue</Text>
                )}
              </TouchableOpacity>
            )}

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>

              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              onPress={() => {
                if (!isGuestLoading) {
                  console.log("🖱️ Go to Dfin button pressed (TouchableOpacity)");
                  guestLogin();
                }
              }}
              style={[
                styles.goToNovisContainer,
                { opacity: isGuestLoading ? 0.7 : 1 }
              ]}
              disabled={isGuestLoading}
            >
              {isGuestLoading ? (
                <ActivityIndicator size="small" color={RED_THEME_COLOR} />
              ) : (
                <Text style={styles.goToNovisText}>Go to Dfin</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
        <Toast />
      </View>
    </GradientWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    // flexDirection: "column",
    // justifyContent: "center",
    // alignItems: "center",
    // paddingHorizontal: 20,
  },
  secondContainer: {
    flex: 1,
    maxHeight: 196,
    width: "100%",
    borderRadius: 9,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    paddingHorizontal: 18,
    // paddingTop: 40,
  },
  contentWrapper: {
    flex: 1,
    flexDirection: "column",
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    // flex: 1,
    // resizeMode: "cover",
    // justifyContent: "center",
    width: 67,
    height: 106,
    marginBottom: 30,
    marginTop: -100,
    // resizeMode: "contain",
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000a0",
  },
  companyCodeText: {
    fontSize: 14,
    marginBottom: 13,
    fontFamily: "Manrope-Medium",
    color: YELLOW_COLOR,
  },
  input: {
    color: "#5D5D5D;",
    height: 43,
    backgroundColor: SECONDARY_COLOR,
    width: "100%",
    borderColor: CARD_BORDER_COLOR,
    borderWidth: 0.4,
    borderRadius: 5,
    paddingVertical: 4,
    fontFamily: "Manrope-Medium",
    fontSize: 15,
    minHeight: 26,
    paddingHorizontal: 15,
  },
  goToNovisText: {
    color: RED_THEME_COLOR,
    fontFamily: "Manrope-Medium",
    fontSize: 14,
  },
  btnContainer: {
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "transparent",
    width: "100%",
    gap: 10,
  },
  goToNovisContainer: {
    width: "100%",
    backgroundColor: "#EBEAEA",
    borderRadius: 6,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
  },
  activeBtn: {
    width: "100%",
    height: 38,
  },
  gradientBtn: {
    width: "100%",
    height: "100%",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  continueText: {
    color: "white",
    fontFamily: "OpenSans-Regular",
    fontSize: 14,
  },
  inactiveBtn: {
    width: "100%",
    backgroundColor: YELLOW_COLOR,
    borderWidth: 0,
    borderRadius: 6,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
  },
  inactiveText: {
    color: "white",
    fontFamily: "OpenSans-Regular",
    fontSize: 14,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 0,
    marginVertical: 10,
  },
  dividerLine: {
    flex: 1,
    height: 0.7,
    backgroundColor: YELLOW_COLOR,
  },
  dividerText: {
    color: YELLOW_COLOR,
    marginHorizontal: 25,
    fontSize: 14,
    fontFamily: "Manrope-Medium",
  },
});

export default Login;
