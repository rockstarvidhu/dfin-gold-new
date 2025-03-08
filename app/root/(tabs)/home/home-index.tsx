import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
  Easing,
  ScrollView,
  View,
} from "react-native";
import {
  PRIMARY_BACKGROUND_COLOR,
  PRIMARY_BACKGROUND_IMAGE,
} from "../../../../constants";
import GoldOzPricing from "../../../../components/home/gold_oz_pricing";
import PriceChart from "../../../../components/home/price_chart";
import BottomBanner from "../../../../components/home/bottom_banner";
import { closeSSE, initializeSSE } from "../../../../services/getRates";
import { API_URL, USER_ID } from "../../../../config";
import * as SecureStore from "expo-secure-store";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useSSE } from "../../../../context/sse-context";
import { toastConfig } from "../../../../config/toast-config";
import { GoldLoader } from "@/components/home/custom-home-loader";
import { GradientWrapper } from "@/components/layout/gradient-wrapper";
import PriceCard from "@/components/price-card";
import LogoHeader from "@/components/home/logo-header";
import PullToRefreshWrapper from "@/components/layout/pull-to-refresh-wrapper";
import { RefreshControl } from "react-native-gesture-handler";
import { useFocusEffect } from "expo-router";

/**
 * Interface for metal rates
 */
export interface MetalRates {
  gramPrice: {
    ask: number;
    bid: number;
  };
  gramNineOneSix: {
    ask: number;
    bid: number;
  };
  nineNineFive: {
    ask: number;
    bid: number;
  };
  ouncePriceUsd: {
    ask: number;
    bid: number;
  };
  tripleNinePointFive: {
    ask: number;
    bid: number;
  };
  ttbPrice: {
    ask: number;
    bid: number;
  };
  silverOuncePriceUsd: {
    ask: number;
    bid: number;
  };
}

export interface GoldOzPricingProps {
  rates: MetalRates;
}

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userID, setUserID] = useState<string | undefined>(undefined);
  const { liveRates } = useSSE();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");

  async function getUserID() {
    try {
      // Get user ID from secure storage
      let currUserID = await SecureStore.getItemAsync("device-id");

      // If user ID is not null, update state variable
      if (currUserID !== null) {
        setUserID(currUserID);
      }
    } catch (error) {
      // Log error if fetching user ID fails
      console.error("Error fetching data:", error);
    }
  }

  const onRefresh = () => {
    setIsRefreshing(true);
    setIsLoading(true);
    setRefresh(refresh + 1);
    setTimeout(() => {
      setIsRefreshing(false);
      setIsLoading(false);
    }, 2000);
  };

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
      setPrimaryColor(data?.color?.primary);
      setSecondaryColor(data?.color?.secondary);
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

  useEffect(() => {
    getUserID();
    if (liveRates) {
      setIsLoading(false); // Set loading to false when data is received
    }
  }, [liveRates]);

  return (
    <GradientWrapper>
      <View style={styles.container}>
        <StatusBar
          barStyle={"light-content"}
          backgroundColor="transparent"
          translucent
        />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={true}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
          }
        >
          <View
            style={{
              marginBottom: 55,
            }}
          >
            <LogoHeader refresh={refresh} showDates={true} />
          </View>
          <View
            style={{
              flex: 1,
              // paddingHorizontal: 8,
            }}
          >
            {/* //TODO - fix type errors */}
            <PriceCard loading={isLoading} rates={liveRates as MetalRates} />
          </View>
          {/* <GoldOzPricing rates={liveRates as MetalRates} /> */}
          <PriceChart rates={liveRates as MetalRates} loading={isLoading} />
          {/* Add some extra content to ensure scrollability */}
        </ScrollView>

        <BottomBanner
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

        <Toast config={toastConfig} />
      </View>
    </GradientWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
  },
  scrollView: {
    padding: 0,
    margin: 0,
    flex: 1,
  },
  scrollViewContent: {
    paddingTop: 60,
    paddingHorizontal: 25,
    paddingBottom: 320, // Adjust this value based on your BottomBanner height
  },
  bottomBannerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    zIndex: 1000, // Ensure banner stays on top
  },
  image: {
    flex: 1,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    padding: 10,
    paddingHorizontal: 10,
  },
  text: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "#000000a0",
  },
  fullScreen: {
    flex: 1, // This ensures that the View takes up the full screen
    justifyContent: "center", // You can adjust alignment as needed
    alignItems: "center",
    // backgroundColor: "lightblue", // Adjust the background color as needed
  },

  container2: {
    overflow: "hidden",
  },
  textContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  text2: {
    fontSize: 18,
  },
});

export default Home;
