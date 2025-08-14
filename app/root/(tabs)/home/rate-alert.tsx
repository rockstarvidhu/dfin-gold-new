import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
  Keyboard,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import { API_URL } from "../../../../config";
import * as SecureStore from "expo-secure-store";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import AlertLoader from "../../../../components/home/alert_loader";
import Toast from "react-native-toast-message";
import { RATE_ALERT_CONSTANTS } from "../../../../constants/rate-alert";
import { useSSE } from "../../../../context/sse-context";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  CARD_WHITE,
  DARK_RED_FONT_COLOR,
  PRICE_CHART_COLOR,
} from "../../../../constants";
import AlertItem from "@/components/home/alert-item";
import { FlatList, RefreshControl } from "react-native-gesture-handler";
import { Api } from "@/api/api";
import { ActivityIndicator } from "react-native-paper";
import ConfirmModal from "@/components/home/confirm-modal";
import { RateAlertShimmer } from "@/components/home/custom-home-loader";
import { GradientWrapper } from "@/components/layout/gradient-wrapper";
import LogoHeader from "../../../../components/home/logo-header";
import { RateAlertLoader } from "@/components/home/custom-loader";
import { router, useFocusEffect } from "expo-router";
import RateLimitModal from "@/components/home/rate-limit-modal";
import CustomDropdown from "@/components/home/custom-dropdown";

interface Alert {
  _id: string;
  // Add other alert properties as needed
}

interface LiveRates {
  [key: string]: {
    bid: number;
    ask: number;
  };
}

const Notifications = () => {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState([
    { label: "Gold OZ", value: "ouncePriceUsd" },
    { label: "Silver OZ", value: "silverOuncePriceUsd" },
    { label: "GRAM 24K", value: "gramPrice" },
    { label: "GRAM 22K", value: "gramNineOneSix" },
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
  const apiService = new Api();
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showRateLimitModal, setShowRateLimitModal] = useState(false);

  const [alertToDelete, setAlertToDelete] = useState<string | null>(null);

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Add this function to fetch alerts
  const fetchAlerts = async (pageNumber = 1, isRefreshing = false) => {
    try {
      if (loading || (!hasMore && !isRefreshing)) return;

      setLoading(true);
      const deviceId = await SecureStore.getItemAsync("device-id");
      const userId = await SecureStore.getItemAsync("user-id");

      const response = await fetch(
        //TODO - add company code also
        `${API_URL}/alerts?deviceId=${deviceId}&comapanyId=${userId}&page=${pageNumber}&perPage=10`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("response", response);

      const data = await response.json();

      if (response.ok) {
        if (isRefreshing) {
          setAlerts(data.alerts);
        } else {
          setAlerts((prev: Alert[]) => [...prev, ...data.alerts]);
        }
        setHasMore(data.alerts.length === 6);
      } else {
        console.error("Error fetching alerts:", data);
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Replace the existing useEffect with useFocusEffect
  useFocusEffect(
    useCallback(() => {
      // Reset page to 1 and fetch alerts when screen comes into focus
      setPage(1);
      fetchAlerts(1, true);

      // Return a cleanup function that closes the dropdown when screen loses focus
      return () => {
        // Close the dropdown when navigating away from the screen
        setOpen(false);
      };
    }, [])
  );
  // Handle refresh
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(1);
    fetchAlerts(1, true);
  }, []);

  // Handle load more
  const handleLoadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchAlerts(nextPage);
    }
  };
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

  const { liveRates } = useSSE() as { liveRates: LiveRates | null };

  const setAlert = async () => {
    if (!targetPrice) {
      return;
    }
    if (alerts.length >= 10) {
      setShowRateLimitModal(true);
      return;
    }
    const deviceId = await SecureStore.getItemAsync("device-id");
    const params = {
      rateType: priceType,
      companyId: userID,
      targetPrice: parseFloat(targetPrice),
      isLessThanOrEqualTo:
        parseFloat(targetPrice) >
        (liveRates?.[priceType as keyof LiveRates]?.bid ?? 0)
          ? false
          : true,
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
        handleRefresh();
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

  const handleDeleteAlert = async (alertId: string) => {
    const options = {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    const apiUrl = `${API_URL}/alerts/${alertId}`;

    fetch(apiUrl, options)
      .then((response) => response.json())
      .then((data) => {
        handleRefresh();
        setAlertToDelete(null);
        setShowDeleteAlert(false);
        Toast.show({
          type: "success",
          text1: "Rate alert deleted successfully!",
          text2: "You will be notified.",
        });
      })
      .catch((error) => {
        Toast.show({
          type: "error",
          text1: "Failed to delete rate alert.",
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
  // Function to get user company info
  const getUserDetail = async () => {
    try {
      // Get user ID from secure storage
      const userId = await SecureStore.getItemAsync("user-id");

      if (!userId) {
        console.log("User ID not found in secure storage");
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
      await SecureStore.setItemAsync("user-data", JSON.stringify(data));
      loadDataFromStorage();
    } catch (error) {
      console.error("Error fetching company info:", error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getUserDetail();
      return () => {
        // Cleanup if needed
      };
    }, [])
  );

  const handleHistoryPress = () => {
    router.push("/root/(tabs)/alert-history");
    // Navigate to the settings screen or perform any action here
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20; // how far from the bottom you want to trigger loading more

    if (
      !loading &&
      hasMore &&
      layoutMeasurement.height + contentOffset.y >=
        contentSize.height - paddingToBottom
    ) {
      handleLoadMore();
    }
  };

  const onDeleteClick = (alertId: string) => {
    setAlertToDelete(alertId);
    setShowDeleteAlert(true);
  };

  if (!liveRates) {
    return (
      <GradientWrapper>
        <RateAlertLoader />
      </GradientWrapper>
    );
  }
  const handleSettingsPress = () => {
    router.push("/root/(tabs)/settings");
    // Navigate to the settings screen or perform any action here
  };

  return (
    <GradientWrapper>
      <View style={styles.container}>
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={[
            styles.scrollContent,
            isKeyboardVisible && styles.scrollContentKeyboard,
            { paddingBottom: 40 + Math.max(insets.bottom, 0) },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onScroll={handleScroll}
          scrollEventThrottle={400} // Adjust this value as needed
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor="#ffffff"
              colors={["#ffffff"]}
            />
          }
        >
          <View
            style={{
              marginBottom: 90,
            }}
          >
            <LogoHeader showSettings={false} />
          </View>

          {/* <Text style={styles.rateAlertText}>
            {RATE_ALERT_CONSTANTS.RATE_ALERT_TITLE}
          </Text> */}
          <View style={styles.rowContainer}>
            <Text style={styles.rateAlertText}>
              {RATE_ALERT_CONSTANTS.RATE_ALERT_TITLE}
            </Text>
            <TouchableOpacity
              style={styles.settingsIcon}
              onPress={handleSettingsPress}
            >
              <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* <DropDownPicker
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
              <AntDesign
                name="caretdown"
                size={12}
                color={DARK_RED_FONT_COLOR}
              />
            )}
            ArrowUpIconComponent={({ style }) => (
              <AntDesign name="caretup" size={12} color={DARK_RED_FONT_COLOR} />
            )}
            dropDownContainerStyle={styles.dropDownContainerStyle}
            maxHeight={300}
            TickIconComponent={({ style }) => (
              <AntDesign
                name="checkcircleo"
                size={13}
                color={DARK_RED_FONT_COLOR}
              />
            )}
          /> */}
          <CustomDropdown
            items={items}
            value={priceType}
            onSelect={(value) => setPriceType(value)}
            placeholder="Select a price type"
            dropdownStyle={styles.dropDownStyle}
            textStyle={styles.dropDownTextStyle}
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
              {priceType === "ouncePriceUsd" ||
              priceType === "silverOuncePriceUsd"
                ? "USD"
                : "AED"}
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

          {/* Alerts Section */}
          <View style={styles.alertsContainer}>
            {alerts.map((item, index) => (
              <>
                <AlertItem
                  key={item._id?.toString() || index.toString()}
                  alertItem={item}
                  onDeleteClick={onDeleteClick}
                />
              </>
            ))}
            <TouchableOpacity
              style={styles.previousAlertsContainer}
              onPress={handleHistoryPress}
            >
              <Text style={styles.previousTextStyle}>View previous alerts</Text>

              <Feather name="arrow-right" size={20} color="white" />
            </TouchableOpacity>

            {/* Loading indicator */}
            {loading && (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color="#FFFFFF" />
              </View>
            )}

            {/* Empty state */}
            {!loading && alerts.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No alerts found</Text>
              </View>
            )}
          </View>
        </ScrollView>
        <RateLimitModal
          visible={showRateLimitModal}
          onClose={() => {
            setShowRateLimitModal(false);
          }}
          message="You must delete existing alerts before adding new ones."
        />

        <ConfirmModal
          visible={showDeleteAlert}
          onConfirm={() => {
            handleDeleteAlert(alertToDelete ?? "");
          }}
          onCancel={() => {
            setShowDeleteAlert(false);
          }}
          description="Do you want to delete this alarm?"
        />
        <Toast />
      </View>
    </GradientWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
  },
  rowContainer: {
    flexDirection: "row", // Arrange items in a row
    alignItems: "center", // Center items vertically
    justifyContent: "center", // Center the text horizontally
    // paddingHorizontal: 20, // Add horizontal padding
    // marginTop: 20, // Add some margin at the top
    position: "relative", // Allow absolute positioning for the icon
  },
  // rateAlertText: {
  //   color: "#FFFFFF",
  //   fontFamily: "Manrope-ExtraBold",
  //   fontSize: 17,
  //   textAlign: "center", // Center the text horizontally
  // },
  settingsIcon: {
    top: 1,
    position: "absolute", // Position the icon absolutely
    right: 4, // Align the icon to the right end
  },
  scrollContent: {
    paddingBottom: 40,
    paddingTop: 89,
    paddingHorizontal: 25,
  },
  scrollContentKeyboard: {
    paddingBottom: 40,
  },
  alertsContainer: {
    marginTop: 20,
    paddingHorizontal: 9,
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
    fontFamily: "Manrope-ExtraBold",
    fontSize: 17,
  },
  dropDownStyle: {
    backgroundColor: PRICE_CHART_COLOR,
    marginTop: 34,
    height: 63,
    borderWidth: 0,
    borderRadius: 13,
  },
  dropDownTextStyle: {
    fontFamily: "Manrope-ExtraBold",
    fontSize: 14,
    color: DARK_RED_FONT_COLOR,
    marginLeft: 10,
    textTransform: "uppercase",
  },
  dropDownContainerStyle: {
    backgroundColor: PRICE_CHART_COLOR,
    marginTop: 20,
    borderWidth: 0,
  },
  dropDownTextCurrentStyle: {
    fontFamily: "Manrope-ExtraBold",
    fontSize: 16,
    color: "#FFFFFF",
    alignSelf: "center",
    marginTop: 30,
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
    backgroundColor: CARD_WHITE,
    marginTop: 31,
    height: 58,
    borderRadius: 9,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rateTextStyle: {
    fontFamily: "Manrope-Bold",
    fontSize: 14,
    color: DARK_RED_FONT_COLOR,
    marginRight: 20,
    marginLeft: 20,
  },
  rateInputStyle: {
    width: "65%",
    color: "#CA7500",
    fontFamily: "Manrope-Bold",
    fontSize: 17,
  },
  setAlertBtn: {
    height: 44,
    marginTop: 17,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 9,
  },
  setAlertBtnText: {
    fontFamily: "Manrope-SemiBold",
    fontSize: 15,
    marginRight: 20,
    marginLeft: 20,
  },
  previousAlertsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // paddingVertical: 10,
  },
  previousTextStyle: {
    fontFamily: "Manrope-SemiBold",
    fontSize: 15,
    color: "#FFFFFF",
    textDecorationLine: "underline",
    // fontWeight: "bold",
  },
  rightArrow: {
    marginLeft: 8,
  },
  alertListContainer: {
    height: 300,
    marginTop: 20,
    borderRadius: 9,
  },
  alertListContent: {
    paddingVertical: 10,
  },
  loaderContainer: {
    // paddingVertical: 20,
    position: "absolute",
    bottom: 0,
    alignItems: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  emptyText: {
    color: "#FFFFFF",
    fontFamily: "OpenSans-Regular",
    fontSize: 14,
  },
});

export default Notifications;
