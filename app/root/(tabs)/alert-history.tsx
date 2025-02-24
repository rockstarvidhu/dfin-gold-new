import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { RefreshControl, ScrollView } from "react-native-gesture-handler";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "../../../config";
import { RED_BG } from "../../../constants";
import { Entypo } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "expo-router";
import { RateAlertLoader } from "@/components/home/custom-loader";
import AlertHistoryItem from "@/components/home/alert-history-item";

interface Alert {
  _id: string;
  // Add other alert properties as needed
}

const AlertHistory = () => {
  const { height } = useWindowDimensions();
  const navigation = useNavigation();

  // State variables
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Load user credentials
  useEffect(() => {
    const loadCredentials = async () => {
      const storedDeviceId = await SecureStore.getItemAsync("device-id");
      const storedUserId = await SecureStore.getItemAsync("user-id");
      setDeviceId(storedDeviceId);
      setUserId(storedUserId);
    };
    loadCredentials();
  }, []);

  // Function to handle scroll events and trigger fetch data when reaching the end
  const handleScroll = (event: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    if (
      !isLoading &&
      hasMore &&
      layoutMeasurement.height + contentOffset.y >=
        contentSize.height - paddingToBottom
    ) {
      console.log("Loading more alerts");
      fetchAlerts();
    }
  };

  // Pull-to-refresh handler
  const onRefresh = async () => {
    console.log("Refreshing alerts");
    setIsRefreshing(true);
    setAlerts([]);
    setPage(1);
    setHasMore(true);
    await fetchAlerts(true);
    setIsRefreshing(false);
  };

  // Function to fetch alerts
  const fetchAlerts = async (refresh = false) => {
    try {
      if (!deviceId || !userId) {
        console.log("Missing credentials");
        return;
      }

      if (!refresh && isLoading) {
        console.log("Already loading");
        return;
      }

      const currentPage = refresh ? 1 : page;
      console.log("Fetching alerts:", { refresh, currentPage, perPage });

      if (!refresh) setIsLoading(true);

      const encodedDeviceId = encodeURIComponent(deviceId);
      const response = await fetch(
        `${API_URL}/alerts/expired?deviceId=${encodedDeviceId}&comapanyId=${userId}&page=${currentPage}&pageSize=${perPage}`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
          },
        }
      );

      const data = await response.json();
      console.log("Response:", data);

      if (response.ok && data.alerts) {
        if (refresh) {
          setAlerts(data.alerts);
        } else {
          setAlerts((prev) => [...prev, ...data.alerts]);
        }
        setHasMore(data.alerts.length === perPage);
        if (!refresh) {
          setPage(currentPage + 1);
        }
        console.log("Alerts updated:", {
          count: data.alerts.length,
          total: refresh
            ? data.alerts.length
            : alerts.length + data.alerts.length,
        });
      } else {
        console.error("Error or empty response:", {
          status: response.status,
          data,
        });
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      if (deviceId && userId) {
        console.log("Screen focused, fetching alerts");
        setAlerts([]);
        setPage(1);
        setHasMore(true);
        fetchAlerts(true);
      }
    }, [deviceId, userId])
  );

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.viewRow}>
        {/* Back Button */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>

        {/* Title Container */}
        <View style={styles.viewCenter}>
          <Text style={styles.textTitle}>Alert History</Text>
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
        {!deviceId || !userId || isLoading || isRefreshing ? (
          <View style={{ flex: 1, width: "100%", height: "100%" }}>
            {Array(5)
              .fill(0)
              .map((_, index) => (
                <RateAlertLoader key={index} />
              ))}
          </View>
        ) : alerts && alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <AlertHistoryItem key={index} alertItem={alert} />
          ))
        ) : (
          <View style={[styles.viewDetailsEmpty, { marginTop: height * 0.3 }]}>
            <Entypo name="notification" size={48} color="#FFFFFF" />
            <Text style={styles.textNoDetails}>No alert history found</Text>
          </View>
        )}
        {/* Bottom loader for pagination */}
        {isLoading && alerts.length > 0 && (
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
    marginTop: 10,
    paddingHorizontal: 20,
    position: "relative",
  },
  viewCenter: {
    position: "absolute",
    left: 0,
    right: 0,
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

export default AlertHistory;
