
import { BANNER_CONSTANTS } from "@/constants";
import React, { useRef, useLayoutEffect, useState } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScrollingTextBannerProps {
  primaryColor: string;
  secondaryColor: string;
  bannerText: string;
}

const ScrollingTextBanner: React.FC<ScrollingTextBannerProps> = ({
  primaryColor,
  secondaryColor,
  bannerText,
}) => {
  const insets = useSafeAreaInsets();
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);

  const translationX = useRef(new Animated.Value(0)).current;

  const handleContainerLayout = (event: any) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const handleTextLayout = (event: any) => {
    setTextWidth(event.nativeEvent.layout.width);
  };

  useLayoutEffect(() => {
    if (textWidth > 0 && containerWidth > 0) {
      const animationStartPosition = containerWidth; // Start from the right edge of the container
      const animationEndPosition = -textWidth; // End when the text is fully out of view

      const animationDuration =
        ((textWidth + containerWidth) / containerWidth) * 5000; // Adjust speed dynamically

      translationX.setValue(animationStartPosition); // Reset to start position

      Animated.loop(
        Animated.timing(translationX, {
          toValue: animationEndPosition,
          duration: animationDuration,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    }
  }, [textWidth, containerWidth]);

  return (
    <View
      onLayout={handleContainerLayout}
      style={[
        styles.container,
        {
          backgroundColor: primaryColor,
          // Lift the banner above the Android navigation bar / gesture area
          bottom: Math.max(insets.bottom, 0),
          marginBottom: 0,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.animatedView,
          {
            transform: [{ translateX: translationX }],
          },
        ]}
      >
        <Text
          onLayout={handleTextLayout}
          style={[styles.text, { color: secondaryColor }]}
        >
          {BANNER_CONSTANTS.BANNER_TEXT}
        </Text>
      </Animated.View>
    </View>
  );
};

export default ScrollingTextBanner;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 25, // Adjust height as needed
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    position: "absolute",
  bottom: 0, // Will be overridden by insets.bottom dynamically
    overflow: "hidden", // Prevent overflow
  marginBottom: 5,

  },
  animatedView: {
    flexDirection: "row",
  },
  text: {
    fontFamily: "Nunito-Bold",
    fontSize: 12, // Adjust font size for better readability
    textTransform: "uppercase",
  },
});






//import React, { useRef, useEffect, useState, useCallback } from "react";
//import { View, Text, Animated, Easing, StyleSheet } from "react-native";
//import { BANNER_CONSTANTS } from "../../constants";
//
//interface ScrollingTextBannerProps {
//  primaryColor: string;
//  secondaryColor: string;
//}
//
//const ScrollingTextBanner: React.FC<ScrollingTextBannerProps> = ({
//  primaryColor,
//  secondaryColor,
//}) => {
//  const [containerWidth, setContainerWidth] = useState(0);
//  const [textWidth, setTextWidth] = useState(0);
//
//  const translationX = useRef(new Animated.Value(containerWidth)).current;
//
//  const handleContainerLayout = useCallback((event) => {
//    setContainerWidth(event.nativeEvent.layout.width);
//  }, []);
//
//  const handleTextLayout = useCallback((event) => {
//    setTextWidth(event.nativeEvent.layout.width);
//  }, []);
//
//  useEffect(() => {
//    const animateScroll = () => {
//      Animated.timing(translationX, {
//        toValue: -textWidth,
//        duration: 6000,
//        easing: Easing.linear,
//        useNativeDriver: true,
//      }).start(() => {
//        translationX.setValue(containerWidth);
//        animateScroll();
//      });
//    };
//
//    if (textWidth > 0 && containerWidth > 0) {
//      animateScroll();
//    }
//  }, [translationX, textWidth, containerWidth]);
//
//  return (
//    <View
//      onLayout={handleContainerLayout}
//      style={[styles.container, { backgroundColor: primaryColor }]}
//    >
//      <Animated.View
//        style={[
//          {
//            transform: [{ translateX: translationX }],
//          },
//        ]}
//      >
//        <Text
//          onLayout={handleTextLayout}
//          style={[styles.text, { color: secondaryColor }]}
//        >
//          {BANNER_CONSTANTS.BANNER_TEXT}
//        </Text>
//      </Animated.View>
//    </View>
//  );
//};
//
//export default ScrollingTextBanner;
//
//const styles = StyleSheet.create({
//  container: {
//    flexDirection: "column",
//    height: "4%",
//    width: "110%",
//    justifyContent: "center",
//    alignItems: "center",
//    position: "absolute",
//    bottom: 4,
//  },
//
//  text: {
//    fontFamily: "Nunito-Bold",
//    fontSize: 12,
//    textTransform: "uppercase",
//  },
//});

