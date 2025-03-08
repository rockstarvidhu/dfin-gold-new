import { router, SplashScreen, Stack } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import FeedbackButton from "../components/feedback/feedback-btn";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import {
  StyleSheet,
  View,
  Platform,
  Text,
  Modal,
  Alert,
  Vibration,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  CARD_BORDER_COLOR,
  DARK_RED_FONT_COLOR,
  PRICE_CHART_COLOR,
  PRIMARY_BACKGROUND_COLOR,
  YELLOW_COLOR,
} from "../constants";
import { useFonts } from "expo-font";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PaperProvider } from "react-native-paper";
import { StatusBar } from "expo-status-bar";

// // Configure notification behavior--
// Notifications.setNotificationHandler({
//   handleNotification: async () => {
//     const appState = await Notifications.getLastNotificationResponseAsync();
//     const isAppInForeground = appState === null; // `null` indicates the app is in the foreground
//     return {
//       shouldShowAlert: !isAppInForeground, // Show alerts only if the app is not in the foreground
//       shouldPlaySound: !isAppInForeground,
//       shouldSetBadge: !isAppInForeground,
//     };
//   },
// });

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});
// Define notification channel profiles
const notificationProfiles = {
  profile1: {
    name: "Default Sound + Long Vibration",
    channelId: "profile1",
    sound: "default", // Use default system sound
    vibrationPattern: [0, 1000, 500, 1000, 500, 1000], // Long vibration pattern
    enableVibrate: true,
  },
  profile2: {
    name: "No Sound + No Vibration",
    channelId: "profile2",
    sound: null,
    vibrationPattern: [],
    enableVibrate: false,
  },
  profile3: {
    name: "Custom Sound + Vibration",
    channelId: "profile3",
    sound: "sound.wav",
    vibrationPattern: [0, 250, 250, 250],
    enableVibrate: true,
  },
  profile4: {
    name: "Custom Sound + No Vibration",
    channelId: "profile4",
    sound: "sound.wav",
    vibrationPattern: [],
    enableVibrate: false,
  },
};

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    // Default channel with default sound
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0], // No vibration
      sound: "default", // Default system sound
    });

    // Default channel with vibration and default sound
    await Notifications.setNotificationChannelAsync("default-vibration", {
      name: "Default with Vibration",
      importance: Notifications.AndroidImportance.HIGH,
      enableVibrate: true,
      vibrationPattern: [0, 250, 250, 250], // Short vibration pattern
      sound: "default", // Default system sound
    });

    // Custom sound with long vibration
    await Notifications.setNotificationChannelAsync("custom-long-vibration", {
      name: "Custom Sound with Long Vibration",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 1000, 500, 1000], // Long vibration pattern
      sound: "sound.wav",
    });

    // Custom sound without vibration
    await Notifications.setNotificationChannelAsync("custom-no-vibration", {
      name: "Custom Sound without Vibration",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0], // No vibration
      sound: "sound.wav",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }

    token = await Notifications.getExpoPushTokenAsync({
      projectId: Constants?.expoConfig?.extra?.eas.projectId,
    });
  }
  console.log("token:", token);

  return token;
}

const Layout: React.FC = () => {
  const [notification, setNotification] =
    useState<Notifications.Notification | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [expoPushToken, setExpoPushToken] = useState("");
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [repeatEnabled, setRepeatEnabled] = useState(true);

  const notificationListener =
    useRef<ReturnType<typeof Notifications.addNotificationReceivedListener>>();
  const responseListener = useRef<Notifications.Subscription | null>(null);

  // Load settings from SecureStore
  const loadSettings = async () => {
    try {
      const vibrationValue = await SecureStore.getItemAsync("vibrationEnabled");
      const repeatValue = await SecureStore.getItemAsync("repeatEnabled");

      setVibrationEnabled(vibrationValue === "true");
      setRepeatEnabled(repeatValue === "true");
    } catch (error) {
      console.error("Error loading settings from SecureStore:", error);
    }
  };

  useEffect(() => {
    loadSettings();
    registerForPushNotificationsAsync().then(async (token) => {
      if (token) {
        setExpoPushToken(token.data);
        await SecureStore.setItemAsync("device-id", token.data);
      }
    });

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        // // Trigger vibration when notification is received
        // if (Platform.OS === "android") {
        //   // Longer vibration pattern: initial vibration followed by 3 pulses with gaps
        //   Vibration.vibrate([0, 1000, 300, 500, 300, 500, 300, 500]);
        // } else {
        //   Vibration.vibrate();
        // }
        // // setModalVisible(true);
        if (notification?.request?.content?.data?.alertType == "rate-alert") {
          setModalVisible(true);
          setNotification(notification);
        }
        //else if (notification?.request?.content?.data?.alertType == "notification-alert") {
        //  router.replace("/root/(tabs)/notifications");
        //} else if (notification?.request?.content?.data?.alertType == "news-alert") {
        //  router.replace("/root/(tabs)/news");
        //}
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        if (
          response?.notification?.request?.content?.data?.alertType ==
          "notification-alert"
        ) {
          router.replace("/root/(tabs)/notifications");
        } else if (
          response?.notification?.request?.content?.data?.alertType ==
          "news-alert"
        ) {
          router.push({
            pathname: "/root/(tabs)/news/news-details",
            params: response?.notification?.request?.content?.data?.news,
          });
        }
        // console.log(response, "response");
        // if (notification?.date?.alertType == "rate-alert") {
        //   setModalVisible(true);
        // }
      });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  // useEffect(() => {
  //   if (notification) {
  //     console.log("Setting modal visible due to notification:", notification);
  //     setModalVisible(true);
  //   }
  // }, [notification]);

  const [fontsLoaded] = useFonts({
    "Nunito-Bold": require("../assets/fonts/Nunito-Bold.ttf"),
    "Nunito-Regular": require("../assets/fonts/Nunito-Regular.ttf"),
    "Nunito-Medium": require("../assets/fonts/Nunito-Medium.ttf"),
    "Nunito-Black": require("../assets/fonts/Nunito-Black.ttf"),
    "Nunito-SemiBold": require("../assets/fonts/Nunito-SemiBold.ttf"),
    "Nunito-Light": require("../assets/fonts/Nunito-Light.ttf"),
    "OpenSans-ExtraBold": require("../assets/fonts/OpenSans-ExtraBold.ttf"),
    "OpenSans-SemiBold": require("../assets/fonts/OpenSans-SemiBold.ttf"),
    "OpenSans-Regular": require("../assets/fonts/OpenSans-Regular.ttf"),
    "OpenSans-Bold": require("../assets/fonts/OpenSans-Bold.ttf"),
    "Manrope-Bold": require("../assets/fonts/Manrope-Bold.ttf"),
    "Manrope-Regular": require("../assets/fonts/Manrope-Regular.ttf"),
    "Manrope-Medium": require("../assets/fonts/Manrope-Medium.ttf"),
    "Manrope-SemiBold": require("../assets/fonts/Manrope-SemiBold.ttf"),
    "Manrope-Light": require("../assets/fonts/Manrope-Light.ttf"),
    "Manrope-ExtraBold": require("../assets/fonts/Manrope-ExtraBold.ttf"),
    "Manrope-ExtraLight": require("../assets/fonts/Manrope-ExtraLight.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <PaperProvider>
        <View style={[styles.container]} onLayout={onLayoutRootView}>
          <View style={{ flex: 1 }}>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="login" />
              <Stack.Screen name="root" />
            </Stack>
            {/* <FeedbackButton /> */}
            {/* <TouchableOpacity
              style={{
                position: "absolute",
                top: 100,
                right: 20,
                backgroundColor: "#008EFF",
                padding: 10,
                borderRadius: 10,
              }}
              onPress={async () => {
                console.log("pressed");
                await Notifications.scheduleNotificationAsync({
                  content: {
                    title: "You've got mail! 📬",
                    sound: "sound.wav", // Provide ONLY the base filename
                  },
                  trigger: {
                    seconds: 5,
                    channelId: "default",
                  },
                });
              }}
            >
              <Ionicons name="checkmark-circle" size={50} color="white" />
            </TouchableOpacity> */}
          </View>
        </View>
      </PaperProvider>

      {/* Notification Modal */}

      <View
        style={[
          styles.modalContainer,
          modalVisible && styles.modalOverlay, // Apply the overlay style only if `open` is true
        ]}
        pointerEvents={modalVisible ? "auto" : "none"}
      >
        <Modal
          animationType="fade"
          visible={modalVisible}
          // visible={true}
          transparent={true}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}
          style={{
            // backgroundColor : "#000000",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
          }}
        >
          <View style={styles.modalView}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close" size={24} color={DARK_RED_FONT_COLOR} />
            </TouchableOpacity>
            <Ionicons
              name="checkmark-circle-outline"
              size={62}
              color={DARK_RED_FONT_COLOR}
              style={{
                marginBottom: 10,
              }}
            />
            {/* <Image
              source={require("../assets/checkmark.png")}
              style={{
                width: 52,
                height: 52,
                marginBottom: 10,
                //marginTop: 20,
              }}
              resizeMode="contain"
            /> */}
            <Text
              style={{
                fontFamily: "Manrope-ExtraBold",
                fontSize: 12,
                color: DARK_RED_FONT_COLOR,
                marginRight: 20,
                marginLeft: 20,
                marginBottom: 5,
              }}
            >
              RATE ALERT
            </Text>
            <Text
              style={{
                fontFamily: "Manrope-Regular",
                fontSize: 12,
                color: DARK_RED_FONT_COLOR,
                marginRight: 20,
                marginLeft: 20,
              }}
            >
              {notification?.request.content.body || "Rate alert received"}
            </Text>
          </View>
        </Modal>
      </View>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRIMARY_BACKGROUND_COLOR,
  },
  modalContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    // backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalOverlay: {
    backgroundColor: "rgba(0, 0, 0, 0.7)", // Dark overlay
  },
  modalView: {
    backgroundColor: PRICE_CHART_COLOR,
    width: "85%",
    height: 180,
    borderRadius: 10,
    // borderWidth: 1,
    borderColor: CARD_BORDER_COLOR,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 999,
    alignSelf: "center",
    marginTop: "auto",
    marginBottom: "auto",
  },
  closeButton: {
    position: "absolute",
    right: 10,
    top: 10,
    padding: 5,
    zIndex: 1,
  },
});

export default Layout;
