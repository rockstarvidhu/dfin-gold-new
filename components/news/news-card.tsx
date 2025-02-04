import {
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import React from "react";
import { Link, router } from "expo-router";
import { useNavigation } from "expo-router";
import { CARD_BACKGROUND_COLOR, CARD_BORDER_COLOR } from "@/constants";

interface NewsItem {
  title: string;
  content: string;
  createdAt: string;
  id: number;
}

interface NewsCardProps {
  newsItem: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ newsItem }) => {
  // Get the window dimensions
  const { height, width } = useWindowDimensions();

  // Get the navigation object
  const navigation = useNavigation();

  // Function to format a date string into a specific format
  function formatDate(inputDateString: string) {
    // Convert the input string into a Date object
    const inputDate = new Date(inputDateString);

    // If the input date is not valid, return "Invalid Date"
    if (isNaN(inputDate)) {
      return "Invalid Date";
    }

    // Format the date into DD-MM-YYYY format
    const dateFormatted = `${String(inputDate.getDate()).padStart(
      2,
      "0"
    )}-${String(inputDate.getMonth() + 1).padStart(
      2,
      "0"
    )}-${inputDate.getFullYear()}`;
    return dateFormatted;
  }

  // Function to format a date string into a time string
  function formatTime(inputDateString: string) {
    // Convert the input string into a Date object
    const inputDate = new Date(inputDateString);

    // If the input date is not valid, return "Invalid Date"
    if (isNaN(inputDate)) {
      return "Invalid Date";
    }

    // Get the hours, minutes, and AM/PM from the date
    const hours = inputDate.getHours() % 12 || 12; // Convert to 12-hour format
    const minutes = String(inputDate.getMinutes()).padStart(2, "0");
    const ampm = inputDate.getHours() < 12 ? "AM" : "PM";

    // Format the time into HH:MM AM/PM format
    const timeFormatted = `${hours}:${minutes} ${ampm}`;
    return timeFormatted;
  }

  const handlePress = () => {
    router.push({
      pathname: "/root/(tabs)/news/news-details",
      params: newsItem,
    });
  };

  return (
    <TouchableOpacity
      style={[
        styles.touchableOpacity,
        { width: width * 0.9, marginBottom: 15 },
      ]}
      onPress={handlePress}
    >
      <Text style={styles.titleText}>{newsItem?.title}</Text>
      <View style={styles.rowView}>
        <Text style={styles.regularText}>
          {formatDate(newsItem?.createdAt)}
        </Text>
        <Text style={styles.regularText}>
          {formatTime(newsItem?.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  link: {
    marginBottom: 12,
    height: 133,
  },
  touchableOpacity: {
    height: 133,
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderRadius: 9,
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
    padding: 20,
    justifyContent: "space-between",
  },
  titleText: {
    fontSize: 17,
    fontFamily: "OpenSans-Bold",
    color: "#FFFFFF",
  },
  rowView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  regularText: {
    fontSize: 12,
    fontFamily: "OpenSans-Regular",
    color: "#FFFFFF",
  },
});
export default NewsCard;
