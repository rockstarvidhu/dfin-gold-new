import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef, ReactNode } from "react";
import {
  View,
  Animated,
  Dimensions,
  ViewStyle,
  StyleProp,
  StyleSheet,
} from "react-native";
import { GradientWrapper } from "../layout/gradient-wrapper";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface ShimmerPlaceholderProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  colors?: [string, string];
}

const LoaderUnit: React.FC<ShimmerPlaceholderProps> = ({
  children,
  style,
  colors = ["#A96100", "rgba(255, 169, 169, 0.03)"], // Default colors
}) => {
  const animatedValue1 = useRef(new Animated.Value(0)).current;
  const animatedValue2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const duration = 1500;

    // Create the first shimmer animation
    const animation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue1, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue1, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    // Create the second shimmer animation with a delay
    const animation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue2, {
          toValue: 1,
          duration: duration,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue2, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    // Start both animations immediately with a slight offset
    animation1.start();
    setTimeout(() => {
      animation2.start();
    }, duration / 3); // Start second animation 1/3 through first animation

    return () => {
      animatedValue1.stopAnimation();
      animatedValue2.stopAnimation();
    };
  }, []);

  const translateX1 = animatedValue1.interpolate({
    inputRange: [0, 1],
    outputRange: [-SCREEN_WIDTH / 4, SCREEN_WIDTH / 4], // Smaller range for tighter animation
  });

  const translateX2 = animatedValue2.interpolate({
    inputRange: [0, 1],
    outputRange: [-SCREEN_WIDTH / 4, SCREEN_WIDTH / 4], // Smaller range for tighter animation
  });

  return (
    <View
      style={[
        {
          width: "100%",
          height: "100%",
          backgroundColor: "transparent",
          overflow: "hidden",
          borderRadius: 8,
        },
        style,
      ]}
    >
      {/* First shimmer wave */}
      <Animated.View
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          transform: [{ translateX: translateX1 }],
          opacity: 0.5,
          borderRadius: 8,
        }}
      >
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1, borderRadius: 8 }}
        />
      </Animated.View>

      {/* Second shimmer wave */}
      <Animated.View
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          transform: [{ translateX: translateX2 }],
          opacity: 0.5,
          borderRadius: 8,
        }}
      >
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1, borderRadius: 8 }}
        />
      </Animated.View>

      {children}
    </View>
  );
};

export default LoaderUnit;

interface CustomRectangleLoaderProps {
  style?: StyleProp<ViewStyle>;
  colors?: [string, string]; // [startColor, endColor]
}

export const CustomRectangleLoader: React.FC<CustomRectangleLoaderProps> = ({
  style,
  colors,
}) => {
  return <LoaderUnit style={style} colors={colors} />;
};

export function RateAlertLoader() {
  return (
    <View style={styles.mainContainer}>
      <View style={[styles.liveRateShimmer]}>
        <CustomRectangleLoader
          style={[styles.titleShimmer, { width: "20%" }]}
          colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
        />
      </View>
      {/* LiveRate Shimmer */}
      <View style={styles.liveRateShimmer}>
        <CustomRectangleLoader
          colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
          style={styles.liveRateLoader}
        />
      </View>

      {/* Rate Alert Title Shimmer */}
      <CustomRectangleLoader
        colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
        style={styles.titleShimmer}
      />

      {/* Dropdown Shimmer */}
      <CustomRectangleLoader
        colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
        style={styles.dropDownShimmer}
      />

      {/* Current Rate Shimmer */}
      <CustomRectangleLoader
        colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
        style={[
          styles.currentRateShimmer,
          {
            height: 48,
            marginTop: 20,
          },
        ]}
      />

      {/* Set Alert Button Shimmer */}
    </View>
  );
}

export function NotificationLoader() {
  return (
    <View style={styles.container2}>
      <View style={styles.contentContainer}>
        {/* Content/Title shimmer - Two lines */}
        <View style={styles.titleContainer}>
          <CustomRectangleLoader
            style={styles.titleShimmer2}
            colors={["#751B00", "rgba(255, 169, 169, 0.03)"]} // Option
          />
          {/*
             
          <ShimmerPlaceholder style={[styles.titleShimmer2, { width: '70%' }]} />
             */}
        </View>

        {/* Date and Time row */}
        <View style={styles.rowViewEnd}>
          <CustomRectangleLoader
            style={styles.dateShimmer}
            colors={["#751B00", "rgba(255, 169, 169, 0.03)"]} // Option
          />
          <CustomRectangleLoader
            style={styles.timeShimmer}
            colors={["#751B00", "rgba(255, 169, 169, 0.03)"]} // Option
          />
        </View>
      </View>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
      </View>
    </View>
  );
}

export function NewsCardLoader() {
  const width = Dimensions.get("window").width;

  return (
    <View
      style={[
        styles.shimmerContainer,
        { width: width * 0.9, marginBottom: 15 },
      ]}
    >
      {/* Title shimmer */}
      <CustomRectangleLoader
        style={styles.titleShimmer3}
        colors={["#C3C3C3", "rgba(255, 169, 169, 0.03)"]} // Option
      />

      {/* Bottom row shimmer */}
      <View style={styles.bottomRow}>
        <CustomRectangleLoader
          style={styles.dateShimmer}
          colors={["#C3C3C3", "rgba(255, 169, 169, 0.03)"]} // Option
        />
        <CustomRectangleLoader
          style={styles.timeShimmer2}
          colors={["#C3C3C3", "rgba(255, 169, 169, 0.03)"]} // Option
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shimmerContainer: {
    height: 133,
    backgroundColor: "#FFF6F6",
    borderRadius: 14,
    borderWidth: 0.4,
    borderColor: "#FFF6F6",
    padding: 20,
    justifyContent: "space-between",
  },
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
    // backgroundColor: "#000000",
    paddingHorizontal: 25,
    paddingTop: 140,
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
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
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
