import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import NovisLogo from "../../assets/novis-logo.svg";
import { LinearGradient } from "expo-linear-gradient";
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
} from "../../constants";

const Login = () => {
  const [isSubmitBtnActive, changeBtnStats] = useState(false);
  const [companyCode, setCompanyCode] = useState("");
  const apiService = new Api();

  const [expoPushToken, setExpoPushToken] = useState("");

  // Function to get device ID
  const getDeviceId = async () => {
    const modelName = await Device.modelName;
    const osBuildId = await Device.osBuildId;
    // Combine model name and OS build ID to create a unique identifier
    return `${modelName}-${osBuildId}`;
  };

  // Function for guest login
  const guestLogin = async () => {
    // Get device ID using expo-device
    const deviceId = await SecureStore.getItemAsync("device-id");
    //const deviceId = "ExponentPushToken[Sd3H8rOgJDs-EKfHlYpSAm]"
    setExpoPushToken(deviceId ?? "");
    if (!deviceId) return;

    // Prepare the payload with the device ID
    const payload = {
      deviceId: deviceId,
    };

    try {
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

      setTimeout(() => {
        Toast.show({
          type: "success",
          text1: "Login successful.",
          text2: "Welcome back!",
        });
      }, 500);

      // Replace the current route with the root route
      router.replace("/root");
    } catch (error) {

      Toast.show({
        type: "error",
        text1: "Unable to log in.",
        text2: "Please try again later.",
      });

      console.error("API request failed:", error);
    }
  };

  // Function for login with company code
  const login = async () => {
    // Get device ID using expo-device
    const deviceId = await SecureStore.getItemAsync("device-id");
    if (!deviceId) return;

    // Prepare the payload with the company code and device ID
    const payload = {
      companyCode: companyCode,
      deviceId: deviceId,
    };

    try {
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
      router.replace("/root");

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
    <View style={styles.container}>
      <NovisLogo height={55} width={96.85} />
      <View style={styles.secondContainer}>
        <Text style={styles.companyCodeText}>Enter company reference code</Text>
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
                login();
              }}
            >
              <LinearGradient
                style={styles.gradientBtn}
                colors={["#418BF8", "#186EF0"]}
              >
                <Text style={styles.continueText}>Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.inactiveBtn}>
              <Text style={styles.inactiveText}>Continue</Text>
            </TouchableOpacity>
          )}

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>

            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            onPress={() => {
              guestLogin();
            }}
            style={styles.goToNovisContainer}
          >
            <Text style={styles.goToNovisText}>Go to Novis</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: PRIMARY_BACKGROUND_COLOR,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  secondContainer: {
    flex: 1,
    maxHeight: 196,
    width: "100%",
    borderRadius: 9,
    backgroundColor: PRIMARY_BACKGROUND_COLOR,
    paddingHorizontal: 18,
    // paddingTop: 40,
  },
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000a0",
  },
  companyCodeText: {
    fontSize: 16,
    marginBottom: 13,
    fontFamily: "OpenSans-Regular",
    color: "white",
  },
  input: {
    color: "#FFFFFF",
    height: 43,
    backgroundColor: CARD_BACKGROUND_COLOR,
    width: "100%",
    borderColor: CARD_BORDER_COLOR,
    borderWidth: 0.4,
    borderRadius: 5,
    paddingVertical: 4,
    fontFamily: "OpenSans-Regular",
    fontSize: 15,
    minHeight: 26,
    paddingHorizontal: 15,
  },
  goToNovisText: {
    color: "#000000",
    fontFamily: "OpenSans-Regular",
    fontSize: 12,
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
    height: 33,
    justifyContent: "center",
    alignItems: "center",
  },
  activeBtn: {
    width: "100%",
    height: 33,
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
    fontSize: 12,
  },
  inactiveBtn: {
    width: "100%",
    backgroundColor: "#1B1A1A",
    borderWidth: 0,
    borderRadius: 6,
    height: 33,
    justifyContent: "center",
    alignItems: "center",
  },
  inactiveText: {
    color: "white",
    fontFamily: "OpenSans-Regular",
    fontSize: 12,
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
    backgroundColor: CARD_BORDER_COLOR,
  },
  dividerText: {
    color: "white",
    marginHorizontal: 25,
    fontSize: 12,
    fontFamily: "OpenSans-Regular",
  },
});

export default Login;
