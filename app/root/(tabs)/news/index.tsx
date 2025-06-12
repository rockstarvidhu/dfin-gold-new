import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as SecureStore from "expo-secure-store";
import { Api } from "../../../../api/api";
import { API_URL } from "../../../../config";
import { NEWS_CONSTANTS, RED_BG } from "../../../../constants";
import { FontAwesome } from "@expo/vector-icons";
import { NewsCardLoader } from "@/components/home/custom-loader";
import NewsCard from "../../../../components/news/news-card";
import { router } from "expo-router";

const News = () => {
  const { width, height } = useWindowDimensions();
  const apiService = new Api();
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false); // NEW: Pull-to-refresh state
  const [userID, setUserID] = useState<string | null>(null);
  const [newsData, setNewsData] = useState<any[]>([]);

  // Fetch news data
  const fetchNews = async (refresh = false) => {
    if (!refresh) setIsLoading(true);
    else {
      setIsLoading(true);
      setIsRefreshing(true); // Show refresh loader
    }
    try {
      let currUserID = await SecureStore.getItemAsync("user-id");
      const payload = {
        userId: currUserID || "",
        page: refresh ? 1 : page + 1, // Reset page if refreshing
        perPage: perPage,
      };

      const data: any = await apiService.news.newsControllerGetAllCompanyNews(
        payload,
        {
          baseUrl: API_URL,
          format: "json",
        }
      );

      if (data) {
        setTimeout(() => {
          setNewsData(refresh ? data.news : [...newsData, ...data.news]);
          setPage(refresh ? 1 : page + 1);
          setIsLoading(false);
          setIsRefreshing(false); // Hide refresh loader
        }, 1000); // Hide refresh loader after 1 second
      }
    } catch (error) {
      console.error(error);
    } finally {
      // setIsLoading(false);
      // setIsRefreshing(false); // Hide refresh loader
    }
  };


  // Pull-to-refresh handler
  const onRefresh = () => {
    setNewsData([]); // Reset news data
    fetchNews(true);
  };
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

  useEffect(() => {
    fetchNews();
  }, [userID]);

  useEffect(() => {
    async function fetchUserId() {
      let currUserID = await SecureStore.getItemAsync("user-id");
      if (currUserID) setUserID(currUserID);
    }
    fetchUserId();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? 0.7 : 1 }
          ]}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          onPress={() => {
            console.log("🔙 News back button pressed");
            router.back();
          }}
        >
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{NEWS_CONSTANTS.NEWS_TITLE}</Text>
        </View>
      </View>

      {/* News List with Pull-to-Refresh */}
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollViewContainer}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {isLoading && !newsData.length ? (
          <View style={{ flex: 1, width: "100%", height: "100%" }}>
            {Array(10)
              .fill(0)
              .map((_, index) => (
                <NewsCardLoader key={index} />
              ))}
          </View>
        ) : newsData.length > 0 ? (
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
        {/* Bottom loader for pagination */}
        {isLoading && newsData.length > 0 && (
          <View style={styles.bottomLoader}>
            <ActivityIndicator size="large" color="#FFFFFF" />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: RED_BG,
    width: "100%",
  },
  scrollViewContainer: {
    paddingHorizontal: 25,
    alignItems: "center",
    paddingBottom: 50,
    width: "100%",
    marginTop: 22,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 30,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    marginLeft: -10,
  },
  backArrow: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleText: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  textNoDetails: {
    fontSize: 14,
    color: "#FFFFFF",
    fontFamily: "Manrope-Regular",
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

export default News;
