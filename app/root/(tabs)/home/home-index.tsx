import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  StatusBar,
  ScrollView,
  View,
  RefreshControl,
} from "react-native";
import {
  PRIMARY_BACKGROUND_COLOR,
  PRIMARY_BACKGROUND_IMAGE,
} from "../../../../constants";
import PriceCard from "@/components/price-card";
import PriceChart from "../../../../components/home/price_chart";
import BottomBanner from "../../../../components/home/bottom_banner";
import * as SecureStore from "expo-secure-store";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useSSE } from "../../../../context/sse-context";
import { toastConfig } from "../../../../config/toast-config";
import { GradientWrapper } from "@/components/layout/gradient-wrapper";
import LogoHeader from "@/components/home/logo-header";
import { useFocusEffect } from "expo-router";
import { API_URL } from "@/config";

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
  const { liveRates } = useSSE(); // Get live rates from SSE context
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");

  // Fetch the user ID only once on the first render
  useEffect(() => {
    const fetchUserID = async () => {
      try {
        // Get user ID from secure storage
        const currUserID = await SecureStore.getItemAsync("device-id");

        // If user ID is not null, update state variable
        if (currUserID) {
          setUserID(currUserID);
        } else {
          console.warn("User ID not found in SecureStore.");
        }
      } catch (error) {
        console.error("Error fetching user ID:", error);
      }
    };

    fetchUserID();
  }, []); // Empty dependency array ensures this runs only once

  // Refresh handler
  const onRefresh = () => {
    setIsRefreshing(true);
    setIsLoading(true);
    setRefresh(refresh + 1);
    setTimeout(() => {
      setIsRefreshing(false);
      setIsLoading(false);
    }, 2000);
  };

  // Fetch user company info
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

  // Fetch user details when the screen is focused
  useFocusEffect(
    React.useCallback(() => {
      getUserDetail();
      return () => {
        // Cleanup if needed
      };
    }, [])
  );

  // Handle live rates updates
  useEffect(() => {
    if (liveRates) {
      setIsLoading(false); // Set loading to false when data is received
    }
  }, [liveRates]); // Only run when liveRates changes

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
            }}
          >
            {/* Pass liveRates to PriceCard */}
            <PriceCard loading={isLoading} rates={liveRates as MetalRates} />
          </View>
          <PriceChart rates={liveRates as MetalRates} loading={isLoading} />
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
});

export default Home;
