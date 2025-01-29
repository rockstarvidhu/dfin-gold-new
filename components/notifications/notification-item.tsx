import { View, Text, StyleSheet } from "react-native";
import React from "react";

const NotificationItem = ({ notificationItem }) => {
  // Function to format a date string into a specific format
  function formatDate(inputDateString: any) {
    // Convert the input string into a Date object
    const inputDate = new Date(inputDateString);

    // If the input date is not valid, return "Invalid Date"
    if (isNaN(inputDate)) {
      return "Invalid Date";
    }

    // Format the date into DD-MM-YYYY format
    const dateFormatted = `${inputDate
      .getDate()
      .toString()
      .padStart(2, "0")}-${(inputDate.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${inputDate.getFullYear()}`;
    return dateFormatted;
  }

  // Function to format a date string into a time string
  function formatTime(inputDateString: any) {
    // Convert the input string into a Date object
    const inputDate = new Date(inputDateString);

    // If the input date is not valid, return "Invalid Date"
    if (isNaN(inputDate)) {
      return "Invalid Date";
    }

    // Get the hours, minutes, and AM/PM from the date
    const hours = inputDate.getHours() % 12 || 12; // Convert to 12-hour format
    const minutes = inputDate.getMinutes().toString().padStart(2, "0");
    const ampm = inputDate.getHours() < 12 ? "AM" : "PM";

    // Format the time into HH:MM AM/PM format
    const timeFormatted = `${hours}:${minutes} ${ampm}`;
    return timeFormatted;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>{notificationItem?.content}</Text>
      <View style={styles.rowViewEnd}>
        <Text style={styles.regularText}>
          {formatDate(notificationItem?.createdAt)}
        </Text>
        <Text style={styles.smallText}>
          {formatTime(notificationItem?.createdAt)}
        </Text>
      </View>
      <View style={styles.divider}></View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    height: 90,
    width: "100%",
    borderRadius: 9,
    paddingTop: 5,
    justifyContent: "space-between",
    marginBottom: 10,
  },
  titleText: {
    fontSize: 15,
    fontFamily: "OpenSans-Bold",
    color: "#FFFFFF",
  },
  rowViewEnd: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  regularText: {
    fontSize: 14,
    fontFamily: "OpenSans-Regular",
    color: "#FFFFFF",
    marginRight: 10,
  },
  smallText: {
    fontSize: 12,
    fontFamily: "OpenSans-Regular",
    color: "#FFFFFF",
  },
  divider: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 0.5,
    width: "100%",
    backgroundColor: "#858585",
  },
});
export default NotificationItem;
