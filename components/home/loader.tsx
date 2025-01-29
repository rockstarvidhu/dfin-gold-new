import {
  View,
  Text,
  Animated,
  StyleSheet,
  Easing,
  Dimensions,
} from "react-native";
import React, { useEffect } from "react";

import { LinearGradient } from "expo-linear-gradient";
import Loader from "./loader";

import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PriceLoader = () => {
  // Initialize a new Animated Value
  const animatedValue = new Animated.Value(0);

  // Use the useEffect hook to start the animation when the component mounts
  useEffect(() => {
    // Start an infinite loop animation
    Animated.loop(
      // Change the animated value over time
      Animated.timing(animatedValue, {
        // The final value of the animation
        toValue: 1,
        // The duration of the animation
        duration: 1000,
        // The easing function to use
        easing: Easing.linear.inOut,
        // Use the native driver for better performance
        useNativeDriver: true,
      })
      // Start the animation
    ).start();
  });

  return (
    <View>
      <ShimmerPlaceholder
        shimmerColors={["#494949", "#494949", "#272727"]}
        style={styles.shimmerPlaceholder}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerPlaceholder: {
    width: "25%",
    height: 13,
    borderRadius: 19,
  },
});

export default PriceLoader;
