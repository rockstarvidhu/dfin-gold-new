import { View, Text, StyleSheet, Platform } from "react-native";
import React from "react";
import { CARD_BORDER_COLOR } from "@/constants";
import { NotificationShimmerLoader } from "../home/custom-home-loader";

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
      <View style={styles.contentContainer}>
        <Text style={styles.titleText} numberOfLines={2}
          ellipsizeMode="tail"
        >
          {notificationItem?.content}
        </Text>
        <View style={styles.rowViewEnd}>
          <Text style={styles.regularText}>
            {formatDate(notificationItem?.createdAt)}
          </Text>
          <Text style={styles.smallText}>
            {formatTime(notificationItem?.createdAt)}
          </Text>
        </View>
      </View>
      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 90,
    width: '100%',
    borderRadius: 9,
    marginBottom: 10,
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  titleText: {
    fontSize: Platform.OS === 'ios' ? 15 : 14,
    fontFamily: 'OpenSans-SemiBold',
    //fontFamily: 'OpenSans-Bold',
    //fontWeight: '200', // or '300' for lighter weight
    color: '#FFFFFF',
    flexWrap: 'wrap',
    flexShrink: 1, // This helps with text truncation
    paddingRight: 8,
  },
  rowViewEnd: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 8,
  },
  regularText: {
    fontSize: Platform.OS === 'ios' ? 14 : 12,
    fontFamily: 'Nunito-Light',
    color: '#FFFFFF',
    marginRight: 10,
  },
  smallText: {
    fontSize: Platform.OS === 'ios' ? 14 : 12,
    fontFamily: 'Nunito-Light',
    //fontFamily: 'OpenSans-Regular',
    //fontWeight: 'light',
    color: '#FFFFFF',
  },
  dividerContainer: {
    width: '100%',
    height: 1, // Fixed height container
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    //marginVertical: 8,
    height: StyleSheet.hairlineWidth, // Uses platform-specific minimum width
    width: '100%',
    backgroundColor: CARD_BORDER_COLOR,
    opacity: 0.5, // Consistent opacity
    borderWidth: Platform.OS === 'ios' ? 0.5 : 0.2, // Platform-specific border width
    borderColor: CARD_BORDER_COLOR,
  },
});
export default NotificationItem;
