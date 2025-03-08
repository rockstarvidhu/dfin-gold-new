import React, { useRef, useEffect, useState, useCallback } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import { BANNER_CONSTANTS } from "../../constants";

interface ScrollingTextBannerProps {
  primaryColor: string;
  secondaryColor: string;
}

const ScrollingTextBanner: React.FC<ScrollingTextBannerProps> = ({
  primaryColor,
  secondaryColor,
}) => {
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);

  const translationX = useRef(new Animated.Value(containerWidth)).current;

  const handleContainerLayout = useCallback((event) => {
    setContainerWidth(event.nativeEvent.layout.width);
  }, []);

  const handleTextLayout = useCallback((event) => {
    setTextWidth(event.nativeEvent.layout.width);
  }, []);

  useEffect(() => {
    const animateScroll = () => {
      Animated.timing(translationX, {
        toValue: -textWidth,
        duration: 6000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(() => {
        translationX.setValue(containerWidth);
        animateScroll();
      });
    };

    if (textWidth > 0 && containerWidth > 0) {
      animateScroll();
    }
  }, [translationX, textWidth, containerWidth]);

  return (
    <View
      onLayout={handleContainerLayout}
      style={[styles.container, { backgroundColor: primaryColor }]}
    >
      <Animated.View
        style={[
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
    flexDirection: "column",
    height: "4%",
    width: "110%",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 4,
  },

  text: {
    fontFamily: "Nunito-Bold",
    fontSize: 12,
    textTransform: "uppercase",
  },
});
