import React, { useEffect, useState, useRef } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from "react-native";
import LiveRate from "../../../../components/home/live_rate_header";
import DropDownPicker from "react-native-dropdown-picker";
import { API_URL } from "../../../../config";
import * as SecureStore from "expo-secure-store";
import { AntDesign } from "@expo/vector-icons";
import { closeSSE, initializeSSE } from "../../../../services/getRates";
import AlertLoader from "../../../../components/home/alert_loader";
import Toast from "react-native-toast-message";
import { RATE_ALERT_CONSTANTS } from "../../../../constants/rate-alert";
import { useSSE } from "../../../../context/sse-context";
import { SafeAreaView } from "react-native-safe-area-context";
import { toastConfig } from "../../../../config/toast-config";
import {
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
} from "../../../../constants";

const Notifications = () => {
  const [items, setItems] = useState([
    { label: "Gold OZ", value: "ouncePriceUsd" },
    { label: "GRAM", value: "gramPrice" },
    { label: "TTB", value: "ttbPrice" },
    { label: "995", value: "nineNineFive" },
    { label: "999.5", value: "tripleNinePointFive" },
  ]);

  const initialValue = items.length > 0 ? items[0].value : null;
  const [open, setOpen] = useState(false);
  const [priceType, setPriceType] = useState<string | null>("ouncePriceUsd");
  const [targetPrice, setTargetPrice] = useState("");
  const [userID, setUserID] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: 150, animated: true });
        }, 50);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const loadDataFromStorage = async () => {
    try {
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

  interface LiveRates {
    [key: string]: {
      bid: number;
      ask: number;
    };
  }

  const { liveRates } = useSSE() as { liveRates: LiveRates };

  const setAlert = async () => {
    const deviceId = await SecureStore.getItemAsync("device-id");
    const params = {
      rateType: priceType,
      companyId: userID,
      targetPrice: parseFloat(targetPrice),
      isLessThanOrEqualTo:
        targetPrice > liveRates?.[priceType]?.bid ? false : true,
      deviceId: deviceId,
    };

    const options = {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
    };

    const apiUrl = `${API_URL}/alerts`;

    fetch(apiUrl, options)
      .then((response) => response.json())
      .then((data) => {
        Toast.show({
          type: "success",
          text1: "Rate alert set successfully!",
          text2: "You will be notified.",
        });
      })
      .catch((error) => {
        Toast.show({
          type: "error",
          text1: "Failed to set rate alert.",
          text2: "Please try again.",
        });
      });
  };

  useEffect(() => {
    async function fetchUserId() {
      try {
        let currUserID = await SecureStore.getItemAsync("user-id");
        if (currUserID !== null) {
          setUserID(currUserID);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchUserId();
  }, []);

  useEffect(() => {
    if (liveRates) {
      setIsLoading(false);
    }
  }, [liveRates]);

  useEffect(() => {
    loadDataFromStorage();
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={[
          styles.scrollContent,
          isKeyboardVisible && styles.scrollContentKeyboard,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LiveRate />
        <Text style={styles.rateAlertText}>
          {RATE_ALERT_CONSTANTS.RATE_ALERT_TITLE}
        </Text>
        <DropDownPicker
          open={open}
          value={priceType || initialValue}
          items={items}
          setOpen={setOpen}
          setValue={setPriceType}
          setItems={setItems}
          containerStyle={{}}
          style={styles.dropDownStyle}
          textStyle={styles.dropDownTextStyle}
          ArrowDownIconComponent={({ style }) => (
            <AntDesign name="caretdown" size={12} color="#FFFFFF" />
          )}
          ArrowUpIconComponent={({ style }) => (
            <AntDesign name="caretup" size={12} color="#FFFFFF" />
          )}
          dropDownContainerStyle={styles.dropDownContainerStyle}
        />
        {liveRates && priceType !== null && liveRates[priceType]?.bid ? (
          <Text style={styles.dropDownTextCurrentStyle}>
            {RATE_ALERT_CONSTANTS.CURRENT_RATE_TITLE}: ${" "}
            <Text style={styles.priceWidthStyle}>
              {liveRates && priceType !== null
                ? liveRates[priceType]?.bid
                : null}
            </Text>
          </Text>
        ) : (
          <View style={styles.currRateTextContainer}>
            <Text style={styles.currRateText}>
              {RATE_ALERT_CONSTANTS.CURRENT_RATE_TITLE}:{" "}
            </Text>
            <View style={styles.currRateLoader}>
              <AlertLoader />
            </View>
          </View>
        )}

        <View style={styles.rateTypeContainer}>
          <Text style={styles.rateTextStyle}>
            {priceType == "ouncePriceUsd" ? "USD" : "AED"}
          </Text>

          <TextInput
            inputMode="decimal"
            style={styles.rateInputStyle}
            value={targetPrice}
            onChangeText={(text) => setTargetPrice(text)}
          />
        </View>
        <TouchableOpacity
          style={[styles.setAlertBtn, { backgroundColor: primaryColor }]}
          onPress={() => {
            setAlert();
          }}
        >
          <Text style={[styles.setAlertBtnText, { color: secondaryColor }]}>
            {RATE_ALERT_CONSTANTS.SET_ALERT_TITLE}
          </Text>
        </TouchableOpacity>

      </ScrollView>

      <Toast />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 10,
  },
  scrollContentKeyboard: {
    paddingBottom: 40,
  },
  mainContainer: {
    backgroundColor: "#000000",
    paddingHorizontal: 10,
    paddingTop: 82,
    flex: 1,
  },
  rateAlertText: {
    color: "#FFFFFF",
    alignSelf: "center",
    fontFamily: "OpenSans-ExtraBold",
    fontSize: 17,
    marginTop: 49,
  },
  dropDownStyle: {
    backgroundColor: CARD_BACKGROUND_COLOR,
    marginTop: 34,
    height: 63,
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
  },
  dropDownTextStyle: {
    fontFamily: "OpenSans-ExtraBold",
    fontSize: 13,
    color: "#FFFFFF",
    marginLeft: 5,
    textTransform: "uppercase",
  },
  dropDownContainerStyle: {
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderColor: CARD_BORDER_COLOR,
    marginTop: 20,
  },
  dropDownTextCurrentStyle: {
    fontFamily: "OpenSans-ExtraBold",
    fontSize: 16,
    color: "#FFFFFF",
    alignSelf: "center",
    marginTop: 30,
    textTransform: "uppercase",
  },
  priceWidthStyle: {
    width: 100,
  },
  currRateTextContainer: {
    marginTop: 30,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  currRateText: {
    fontFamily: "OpenSans-ExtraBold",
    fontSize: 16,
    color: "#FFFFFF",
    alignSelf: "center",
    textTransform: "uppercase",
  },
  currRateLoader: {
    marginLeft: 10,
    width: 100,
  },
  rateTypeContainer: {
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
    marginTop: 31,
    height: 58,
    borderRadius: 9,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rateTextStyle: {
    fontFamily: "OpenSans-ExtraBold",
    fontSize: 14,
    color: "#FFFFFF",
    marginRight: 20,
    marginLeft: 20,
  },
  rateInputStyle: {
    width: "65%",
    color: "#F8C957",
    fontFamily: "OpenSans-ExtraBold",
  },
  setAlertBtn: {
    height: 44,
    marginTop: 17,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 9,
  },
  setAlertBtnText: {
    fontFamily: "OpenSans-SemiBold",
    fontSize: 15,
    marginRight: 20,
    textTransform: "uppercase",
    marginLeft: 20,
  },
});

export default Notifications;
