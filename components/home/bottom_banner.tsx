import React, { useRef, useEffect, useState, useCallback } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import {
  BANNER_CONSTANTS,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from "../../constants";
import * as SecureStore from "expo-secure-store";

const ScrollingTextBanner = () => {
  const [containerWidth, setContainerWidth] = useState(0);
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");

  const loadDataFromStorage = async () => {
    try {
      // Retrieve company name and logo URI from AsyncStorage
      const userDataString = await SecureStore.getItemAsync("user-data");
      if (userDataString) {
        const userData = await JSON.parse(userDataString);

        setPrimaryColor(userData?.color?.primary);
        setSecondaryColor(userData?.color?.secondary);
      }
    } catch (error) {
      console.error("Error loading data from AsyncStorage:", error);
    }
  };

  const handleContainerLayout = useCallback((event) => {
    setContainerWidth(event.nativeEvent.layout.width);
  }, []);

  const translationX = useRef(new Animated.Value(containerWidth)).current;

  const [textWidth, setTextWidth] = useState(0);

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

  useEffect(() => {
    // Load data from AsyncStorage when the component mounts
    loadDataFromStorage();
  }, []);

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
    // flex: 1,
    width: "110%",
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: PRIMARY_COLOR,

    position: "absolute",
    bottom: 8,
  },

  text: {
    fontFamily: "Nunito-Bold",
    // color: SECONDARY_COLOR,
    fontSize: 12,
    textTransform: "uppercase",
  },
});
