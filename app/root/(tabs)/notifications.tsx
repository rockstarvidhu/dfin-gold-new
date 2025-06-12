import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  ActivityIndicator,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { RefreshControl, ScrollView } from "react-native-gesture-handler";
import NotificationItem from "../../../components/notifications/notification-item";
import * as SecureStore from "expo-secure-store";
import { Api } from "../../../api/api";
import { API_URL } from "../../../config";
import { NOTIFICATION_CONSTANTS, RED_BG } from "../../../constants";
import { Entypo } from "@expo/vector-icons";
import { router } from "expo-router";
import { NotificationShimmerLoader } from "@/components/home/custom-home-loader";
import { NotificationLoader } from "@/components/home/custom-loader";

const Notifications = () => {
  const { height } = useWindowDimensions();

  // Navigation function for back button

  // Instance of API service
  const apiService = new Api();

  // State variables
  const [userID, setUserID] = useState<string | null>(null);
  const [notificationData, setNotificationData] = useState<any[]>([]);
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Function to handle scroll events and trigger fetch data when reaching the end
  const handleScroll = (event: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    if (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    ) {
      fetchNotifications();
    }
  };
  // Pull-to-refresh handler
  const onRefresh = () => {
    setNotificationData([]); // Reset news data
    fetchNotifications(true);
  };

  // Function to fetch notifications
  const fetchNotifications = async (refresh = false) => {
    if (!refresh) setIsLoading(true);
    else {
      setIsLoading(true);
      setIsRefreshing(true); // Show refresh loader
    }

    setIsLoading(true);
    const deviceId = await SecureStore.getItemAsync("device-id");
    let currUserID = await SecureStore.getItemAsync("user-id");
    if (!currUserID) return;

    const payload = {
      userId: currUserID,
      page: page + 1,
      perPage: perPage,
    };

    try {
      const data: any =
        await apiService.notification.notificationControllerGetAllCompanyNotifications(
          payload,
          {
            baseUrl: API_URL,
            format: "json",
          }
        );

      if (data) {
        setNotificationData([...notificationData, ...data?.notifications]);
        setPage(page + 1);
      }
      setIsLoading(false);
      setIsRefreshing(false);
    } catch (error) {
      setIsLoading(false);
      setIsRefreshing(false);
      // Handle API request failure
      //console.error("API request failed:", error);
    }
  };

  // Use effect hook to fetch notifications when the component mounts or userID changes
  useEffect(() => {
    fetchNotifications();
  }, [userID]);

  // Use effect hook to fetch User-ID when the component mounts
  useEffect(() => {
    async function fetchData() {
      try {
        let currUserID = await SecureStore.getItemAsync("user-id");

        if (currUserID !== null) {
          setUserID(currUserID);
        }
      } catch (error) {
        //console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.viewRow}>
        {/* Back Button */}
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? 0.7 : 1 }
          ]}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          onPress={() => {
            console.log("🔙 Back button pressed");
            router.back();
          }}
        >
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        {/* Title Container */}
        <View style={styles.viewCenter}>
          <Text style={styles.textTitle}>
            {NOTIFICATION_CONSTANTS.NOTIFICATION_TITLE}
          </Text>
        </View>
      </View>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
      >
        {isLoading && !notificationData.length ? (
          <View style={{ flex: 1, width: "100%", height: "100%" }}>
            {Array(10)
              .fill(0)
              .map((_, index) => (
                <NotificationLoader key={index} />
              ))}
          </View>
        ) : notificationData && notificationData.length > 0 ? (
          notificationData.map((notificationItem, index) => (
            <NotificationItem key={index} notificationItem={notificationItem} />
          ))
        ) : (
          <View style={[styles.viewDetailsEmpty, { marginTop: height * 0.3 }]}>
            <Entypo name="notifications-off" size={48} color="#FFFFFF" />
            <Text style={styles.textNoDetails}>
              {NOTIFICATION_CONSTANTS.EMPTY_NOTIFICATION_TITLE}
            </Text>
          </View>
        )}
        {/* Bottom loader for pagination */}
        {isLoading && notificationData.length > 0 && (
          <View style={styles.bottomLoader}>
            <ActivityIndicator size="large" color="#FFFFFF" />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: RED_BG,
  },
  scrollView: {
    paddingHorizontal: 25,
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 50,
  },
  viewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 30,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 60, // Much larger touch area for iOS
    height: 60, // Much larger touch area for iOS
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    marginLeft: -10, // Adjust positioning
  },
  backArrow: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

  viewCenter: {
    flex: 1,
    alignItems: "center",
  },
  textTitle: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  textNoDetails: {
    fontSize: 16,
    color: "#FFFFFF",
    fontFamily: "OpenSans-Regular",
    marginTop: 5,
  },
  viewDetailsEmpty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "40%",
  },
  bottomLoader: {
    width: "100%",
    paddingVertical: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Notifications;
