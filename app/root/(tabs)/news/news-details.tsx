import { View, Text, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import LiveRate from "../../../../components/home/logo-header";
import { ScrollView } from "react-native-gesture-handler";
import { router } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { NEWS_CONSTANTS, RED_BG } from "../../../../constants";

interface NewsDetailProps {}

const NewsDetail: React.FC<NewsDetailProps> = () => {
  // Use local search parameters
  const params = useLocalSearchParams();

  // Function to format date
  function formatDate(inputDateString: string) {
    // Create a new date object from the input string
    const dateObject = new Date(inputDateString);

    // Options for date formatting
    const options: Intl.DateTimeFormatOptions = {
      weekday: "short" as const,
      day: "numeric",
      month: "short" as const,
      year: "numeric",
    };

    // Format the date
    const formattedDate = dateObject.toLocaleDateString("en-US", options);

    // Return the formatted date
    return formattedDate;
  }

  // Function to format time
  function formatTime(inputDateString: string) {
    // Create a new date object from the input string
    const inputDate = new Date(inputDateString);

    // Check if the date is valid
    if (isNaN(inputDate)) {
      return "Invalid Date";
    }

    // Get the hours in 12-hour format
    const hours = inputDate.getHours() % 12 || 12;

    // Get the minutes, padded with a zero if less than 10
    const minutes = inputDate.getMinutes().toString().padStart(2, "0");

    // Determine whether it's AM or PM
    const ampm = inputDate.getHours() < 12 ? "AM" : "PM";

    // Format the time
    const timeFormatted = `${hours}:${minutes} ${ampm}`;

    // Return the formatted time
    return timeFormatted;
  }

  const handleBack = () => {
    console.log("🔙 News detail back button pressed");
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.titleContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            { opacity: pressed ? 0.7 : 1 }
          ]}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          onPress={handleBack}
        >
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        <View style={styles.newsTitleContainer}>
          <Text style={styles.titleStyle}>
            {NEWS_CONSTANTS.NEWS_DETAIL_TITLE}
          </Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <Text style={[styles.titleText]}>{params.title || ""}</Text>

        <Text style={[styles.dateText]}>
          {params.createdAt ? formatDate(params.createdAt as string) : ""}{" "}
          {"  "}
          {params.createdAt ? formatTime(params.createdAt as string) : ""}
        </Text>

        {/* About Us text */}
        <Text style={styles.contentText}>{params.content || ""}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: RED_BG,
  },
  scrollViewContainer: {
    paddingHorizontal: 25,
    paddingBottom: 50,
    marginTop: 50,
  },
  titleContainer: {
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
  newsTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleStyle: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  titleText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "Manrope-Medium",
    textAlign: "left",
  },
  contentText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    marginTop: 37,
    textAlign: "left",
  },
  dateText: {
    color: "#ccFFFFFF",
    fontSize: 11,
    fontFamily: "Manrope-Regular",
    alignSelf: "flex-start",
    // marginLeft: 10,
    marginTop: 5,
  },
});

export default NewsDetail;
