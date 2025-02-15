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
import LiveRate from "../../../../components/home/live_rate_header";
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
import HeaderLoader, {
  RateAlertShimmer,
} from "@/components/home/header-loader";
import { GoldLoader } from "@/components/home/custom-home-loader";
import { GradientWrapper } from "@/components/layout/gradient-wrapper";
import PriceCard from "@/components/price-card";

/**
 * Interface for metal rates
 */
export interface MetalRates {
  gramPrice: {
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
}

export interface GoldOzPricingProps {
  rates: MetalRates;
}

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userID, setUserID] = useState<string | undefined>(undefined);
  const { liveRates } = useSSE();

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

  useEffect(() => {
    getUserID();
    if (liveRates) {
      setIsLoading(false); // Set loading to false when data is received
    }
  }, [liveRates]);

  return (
    <GradientWrapper>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={"light-content"} backgroundColor="transparent" />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={true}
        >
          <LiveRate />
          <View
            style={{
              flex: 1,
              paddingHorizontal: 8,
            }}
          >
            <PriceCard />
          </View>
          {/* <GoldOzPricing rates={liveRates as MetalRates} /> */}
          <PriceChart rates={liveRates as MetalRates} />
          {/* Add some extra content to ensure scrollability */}
        </ScrollView>

        {/* <BottomBanner /> */}

        <Toast config={toastConfig} />
      </SafeAreaView>
    </GradientWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    paddingTop: 30,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 10,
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
    backgroundColor: "lightblue", // Adjust the background color as needed
  },
  //container: {
  //  flex: 1,
  //  flexDirection: "column",
  //  backgroundColor: PRIMARY_BACKGROUND_COLOR,
  //  // justifyContent: "center",
  //  // alignItems: "center",
  //  paddingHorizontal: 10,
  //  paddingTop: 30,
  //},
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
