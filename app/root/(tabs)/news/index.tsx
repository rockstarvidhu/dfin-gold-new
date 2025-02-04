import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { ScrollView } from "react-native-gesture-handler";
import NewsCard from "../../../../components/news/news-card";
import { useNavigation, router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { Api } from "../../../../api/api";
import { API_URL } from "../../../../config";
import { NEWS_CONSTANTS } from "../../../../constants";
import { FontAwesome } from "@expo/vector-icons";
import { NewsCardShimmer } from "@/components/home/custom-home-loader";
interface NewsProps {
  // Add any other props your component might receive
}

const News: React.FC<NewsProps> = (props) => {
  const { width, height } = useWindowDimensions();
  // Hook to navigate between screens
  const navigation = useNavigation();

  // Instance of the API service
  const apiService = new Api();

  // State variables for pagination
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // State variable for user ID
  const [userID, setUserID] = useState<string | null>(null);

  // State variable for news data
  const [newsData, setNewsData] = useState<any[]>([]);

  // Function to handle scroll events
  const handleScroll = (event: any) => {
    // Destructure event properties
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;

    // Check if the user has scrolled to the bottom
    if (
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom
    ) {
      // Fetch more news
      fetchNews();
    }
  };

  // Asynchronous function to fetch news
  const fetchNews = async () => {
    setIsLoading(true);

    // Get device ID from secure storage
    const deviceId = await SecureStore.getItemAsync("device-id");
    let currUserID = await SecureStore.getItemAsync("user-id");

    // Prepare payload for API request
    const payload = {
      userId: currUserID || "",
      page: page + 1,
      perPage: perPage,
    };

    try {
      // Make API request
      const data: any = await apiService.news.newsControllerGetAllCompanyNews(
        payload,
        {
          baseUrl: API_URL,
          format: "json",
        }
      );

      // If data is received, update state variables
      if (data) {
        setNewsData([...data?.news, ...newsData]);
        setPage(page + 1);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      // Log error if API request fails
    }
  };

  // Use effect hook to fetch news when user ID changes
  useEffect(() => {
    fetchNews();
  }, [userID]);

  // Use effect hook to fetch user ID when component mounts
  useEffect(() => {
    async function fetchUserId() {
      try {
        // Get user ID from secure storage
        let currUserID = await SecureStore.getItemAsync("user-id");

        // If user ID is not null, update state variable
        if (currUserID !== null) {
          setUserID(currUserID);
        }
      } catch (error) {
        // Log error if fetching user ID fails
      }
    }

    // Call fetchUserId function
    fetchUserId();
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{NEWS_CONSTANTS.NEWS_TITLE}</Text>
        </View>
      </View>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollViewContainer}
      >
        {/* news -cards */}

        {/* Render NewsCards dynamically based on newsData */}
        {
          isLoading && !newsData.length ?
            (
              <View style={{ flex: 1, width: '100%', height: '100%' }}>
                {Array(10).fill(0).map((_, index) => (
                  <NewsCardShimmer key={index} />
                ))}
              </View>
            )
            :
            newsData && newsData.length > 0 ? (
              newsData.map((newsItem, index) => (
                <NewsCard key={index} newsItem={newsItem} />
              ))
            ) : (
              <View style={[styles.viewDetailsEmpty, { marginTop: height * 0.3 }]}>
                <FontAwesome name="newspaper-o" size={48} color="#FFFFFF" />
                <Text style={styles.textNoDetails}>
                  {NEWS_CONSTANTS.NEWS_EMPTY_TITLE}
                </Text>
              </View>
            )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: "#000000",
    width: "100%",
  },
  scrollViewContainer: {
    // flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    paddingBottom: 50,
    width: "100%",
    marginTop: 20,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
    // paddingHorizontal: 39,
    paddingHorizontal: 20,
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleText: {
    fontSize: 16,
    fontFamily: "OpenSans-ExtraBold",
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
});

export default News;
