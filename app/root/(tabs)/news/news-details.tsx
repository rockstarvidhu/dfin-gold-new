import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import LiveRate from "../../../../components/home/live_rate_header";
import { ScrollView } from "react-native-gesture-handler";
import { useNavigation, router } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { NEWS_CONSTANTS } from "../../../../constants";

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

  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.titleContainer}>
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>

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
    backgroundColor: "#000000",
  },
  scrollViewContainer: {
    paddingHorizontal: 20,
    paddingBottom: 50,
    marginTop: 20,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
    paddingHorizontal: 20,
  },
  newsTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  titleStyle: {
    fontSize: 16,
    fontFamily: "OpenSans-ExtraBold",
    color: "#FFFFFF",
  },
  titleText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "OpenSans-Bold",
    textAlign: "left",
  },
  contentText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "OpenSans-Regular",
    marginTop: 37,
    textAlign: "left",
  },
  dateText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "OpenSans-Regular",
    alignSelf: "flex-start",
    // marginLeft: 10,
    marginTop: 5,
  },
});

export default NewsDetail;
