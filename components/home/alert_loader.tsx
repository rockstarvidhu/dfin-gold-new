import { View, Animated, Easing, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const AlertLoader = () => {
  // Create a new Animated.Value and initialize it to 0
  const animatedValue = new Animated.Value(0);

  // Use the useEffect hook to start an animation when the component mounts
  useEffect(() => {
    // Start a looped animation
    Animated.loop(
      // Animate the value over time
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear.inOut,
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
    height: 13,
    borderRadius: 19,
    width: 100,
  },
});

export default AlertLoader;
