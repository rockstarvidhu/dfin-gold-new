import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { CARD_BACKGROUND_COLOR, CARD_BORDER_COLOR } from "@/constants";

const { width } = Dimensions.get("window");

const ShimmerPlaceholder = ({ children, style }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 3500, // Duration for the shimmer effect
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();

    return () => {
      animatedValue.stopAnimation();
    };
  }, []);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200], // The translation is based on the width of the loader
  });

  return (
    <View
      style={[
        {
          width: 200,
          height: 100,
          backgroundColor: "transparent",
          overflow: "hidden",
        },
        style,
      ]}
    >
      <Animated.View
        style={{
          width: 200, // This is the width of the loader container
          height: "100%", // Full height of the container
          position: "absolute",
          transform: [{ translateX }],
        }}
      >
        <LinearGradient
          colors={["#A96100", "rgba(255, 169, 169, 0.03)", "#A96100"]} // Gradient colors for shimmer effect
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          locations={[0, 0.5, 0.97]} // Creating a gradient with a small section at the end
          style={{ flex: 1 }}
        />
      </Animated.View>
      {children}
    </View>
  );
};

const CustomShimmerLoader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.gridContainer}>
        {[1, 2, 3, 4, 5].map((item) => (
          <View key={item} style={styles.gridRow}>
            <View style={styles.innerContainer}>
              <ShimmerPlaceholder
                style={[styles.gridItem, { height: item === 1 ? 16 : 12 }]}
              />
              <View style={styles.verticalLine} />
              <ShimmerPlaceholder
                style={[styles.gridItem, { height: item === 1 ? 16 : 12 }]}
              />
              <View style={styles.verticalLine} />
              <ShimmerPlaceholder
                style={[styles.gridItem, { height: item === 1 ? 16 : 12 }]}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export function GoldLoader() {
  return (
    <View style={styles.container1}>
      <View style={styles.content}>
        {/* Avatar/Profile Circle */}
        <ShimmerPlaceholder style={styles.avatar} />

        {/* Right side content */}
        <View style={styles.textContainer}>
          {/* First line - longer */}
          <ShimmerPlaceholder style={styles.topLine} />

          {/* Vertical Line */}
          <View style={styles.verticalLine2} />

          {/* Second line - shorter */}
          <ShimmerPlaceholder style={styles.bottomLine} />
        </View>
      </View>
    </View>
  );
}

export function RateAlertShimmer() {
  return (
    <View style={styles.mainContainer}>
      <View style={[styles.liveRateShimmer]}>
        <ShimmerPlaceholder style={[styles.titleShimmer, { width: "20%" }]} />
      </View>
      {/* LiveRate Shimmer */}
      <View style={styles.liveRateShimmer}>
        <ShimmerPlaceholder style={styles.liveRateLoader} />
      </View>

      {/* Rate Alert Title Shimmer */}
      <ShimmerPlaceholder style={styles.titleShimmer} />

      {/* Dropdown Shimmer */}
      <ShimmerPlaceholder style={styles.dropDownShimmer} />

      {/* Current Rate Shimmer */}
      <ShimmerPlaceholder style={styles.currentRateShimmer} />

      {/* Set Alert Button Shimmer */}
    </View>
  );
}

export function NotificationShimmerLoader() {
  return (
    <View style={styles.container2}>
      <View style={styles.contentContainer}>
        {/* Content/Title shimmer - Two lines */}
        <View style={styles.titleContainer}>
          <ShimmerPlaceholder style={styles.titleShimmer2} />
          {/*
             
          <ShimmerPlaceholder style={[styles.titleShimmer2, { width: '70%' }]} />
             */}
        </View>

        {/* Date and Time row */}
        <View style={styles.rowViewEnd}>
          <ShimmerPlaceholder style={styles.dateShimmer} />
          <ShimmerPlaceholder style={styles.timeShimmer} />
        </View>
      </View>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
      </View>
    </View>
  );
}

export function NewsCardShimmer() {
  const width = Dimensions.get("window").width;

  return (
    <View
      style={[
        styles.shimmerContainer,
        { width: width * 0.9, marginBottom: 15 },
      ]}
    >
      {/* Title shimmer */}
      <ShimmerPlaceholder style={styles.titleShimmer3} />

      {/* Bottom row shimmer */}
      <View style={styles.bottomRow}>
        <ShimmerPlaceholder style={styles.dateShimmer} />
        <ShimmerPlaceholder style={styles.timeShimmer2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container1: {
    backgroundColor: "#222",
    borderRadius: 16,
    padding: 20,
    //margin: 16,
    height: 110,
    alignItems: "center",
    borderWidth: 0.4,
    borderColor: "#D6D6D6",
    marginTop: 30,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    height: 24,
    borderRadius: 7,
    width: "30%",
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
    gap: 12,
  },
  topLine: {
    height: 14,
    borderRadius: 7,
    width: "90%",
  },
  verticalLine2: {
    width: "90%", // Match the width of the top loader
    height: 1, // Thin line height
    backgroundColor: "#D6D6D6",
    opacity: 0.3,
    alignSelf: "flex-start", // Align with the left side
    marginVertical: 4,
  },
  bottomLine: {
    height: 14,
    borderRadius: 7,
    width: "90%",
  },

  container: {
    backgroundColor: "#771014",
    width: 300,
    // flex: 1,
    marginTop: 40,
  },
  gridContainer: {
    backgroundColor: "#771014",
    gap: 12,
  },
  gridRow: {
    backgroundColor: "#771014",
    padding: 16,
    borderRadius: 8,
    borderColor: "#D6D6D6",
    borderWidth: 0.3,
    height: 58,
  },
  innerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: "100%",
  },
  gridItem: {
    width: "30%",
    height: 14,
    borderRadius: 10,
  },
  verticalLine: {
    width: 1, // Increased width to make it more visible
    height: "100%",
    backgroundColor: "#D6D6D6",
    opacity: 0.3, // Added opacity to make it subtle
  },

  mainContainer: {
    backgroundColor: "#000000",
    paddingHorizontal: 10,
    paddingTop: 82,
    flex: 1,
  },
  liveRateShimmer: {
    height: 100, // Adjust based on your LiveRate component height
    width: "100%",
  },
  liveRateLoader: {
    height: "80%",
    borderRadius: 12,
  },
  titleShimmer: {
    width: "40%",
    height: 20,
    alignSelf: "center",
    marginTop: 49,
    borderRadius: 8,
  },
  dropDownShimmer: {
    width: "100%",
    height: 63,
    marginTop: 34,
    borderRadius: 10,
  },
  currentRateShimmer: {
    width: "100%",
    height: 40,
    alignSelf: "center",
    marginTop: 30,
    borderRadius: 10,
  },
  rateTypeContainer: {
    backgroundColor: "#222", // CARD_BACKGROUND_COLOR
    borderWidth: 0.4,
    borderColor: "#D6D6D6", // CARD_BORDER_COLOR
    marginTop: 31,
    height: 58,
    borderRadius: 9,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  currencyShimmer: {
    width: 40,
    height: 16,
    borderRadius: 4,
  },
  inputShimmer: {
    width: "65%",
    height: 16,
    borderRadius: 4,
  },
  buttonShimmer: {
    width: "100%",
  },

  container2: {
    //paddingHorizontal: 16,
  },
  contentContainer: {
    paddingVertical: 16,
    gap: 12,
  },
  titleContainer: {
    gap: 8,
  },
  titleShimmer2: {
    height: 35,
    borderRadius: 8,
    width: "100%",
  },
  rowViewEnd: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 12,
  },
  dateShimmer: {
    height: 12,
    width: 80,
    borderRadius: 6,
  },
  timeShimmer: {
    height: 12,
    width: 60,
    borderRadius: 6,
  },
  dividerContainer: {
    width: "100%",
  },
  divider: {
    height: 1,
    backgroundColor: "#D6D6D6",
    opacity: 0.3,
  },

  shimmerContainer: {
    height: 133,
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderRadius: 14,
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
    padding: 20,
    justifyContent: "space-between",
  },
  titleShimmer3: {
    height: 45, // Approximately 2 lines of text
    width: "100%",
    borderRadius: 6,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateShimmer2: {
    height: 14,
    width: "30%",
    borderRadius: 4,
  },
  timeShimmer2: {
    height: 14,
    width: "20%",
    borderRadius: 4,
  },
});

export default CustomShimmerLoader;
