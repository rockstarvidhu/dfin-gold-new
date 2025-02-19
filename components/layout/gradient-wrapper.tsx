import React from "react";
import { View, ViewProps, StyleSheet, SafeAreaView } from "react-native";
import Svg, { Defs, RadialGradient, Stop, Rect } from "react-native-svg";

interface GradientWrapperProps extends ViewProps {
  children: React.ReactNode;
}

export const GradientWrapper: React.FC<GradientWrapperProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <View
      style={[
        styles.container,

        {
          margin: 0,
          padding: 0,
        },
        // style,
      ]}
    >
      <Svg
        width="100%"
        height="100%"
        style={[
          StyleSheet.absoluteFill,
          {
            padding: 0,
            margin: 0,
          },
        ]}
      >
        <Defs>
          <RadialGradient
            id="grad"
            cx="50%"
            cy="50%"
            rx="0.5"
            ry="0.5"
            fx="50%"
            fy="50%"
            gradientUnits="objectBoundingBox"
          >
            <Stop offset="0" stopColor="#B11F24" stopOpacity="1" />
            <Stop offset="1" stopColor="#771014" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
      </Svg>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    position: "relative",
    margin: 0,
    backgroundColor: "blue",
  },
});
