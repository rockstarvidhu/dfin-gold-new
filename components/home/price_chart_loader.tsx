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

const { width } = Dimensions.get("window");

const AnimatedLG = Animated.createAnimatedComponent(LinearGradient);

const PriceChartLoader = () => {
  const animatedValue = new Animated.Value(0);
  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear.inOut,
        useNativeDriver: true,
      })
    ).start();
  });

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, width],
  });
  return (
    <View style={{ marginTop: 40, marginHorizontal: 10 }}>
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 14,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 13,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 14,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 14,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 14,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "100%",
          height: 6,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "90%",
          height: 14,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
      <ShimmerPlaceholder
        shimmerColors={["#2B2B2B", "#272727", "#272727"]}
        style={{
          width: "40%",
          height: 8,
          marginTop: 5,
          borderRadius: 19,
        }}
      />
    </View>
  );
};

export default PriceChartLoader;
