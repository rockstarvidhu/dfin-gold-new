import React from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  PRIMARY_FONT_COLOR,
  RED_FONT_COLOR,
  YELLOW_FONT_COLOR,
} from "@/constants";
const PriceCard = () => {
  return (
    <View>
      {/* Gold Card */}
      <LinearGradient
        start={{ x: 0, y: 0 }} // Left side
        end={{ x: 1, y: 0 }} // Right side
        colors={["#500000", "#B13309"]}
        style={styles.container}
      >
        {/* Background Image */}
        <ImageBackground
          source={require("../../assets/spiral.png")} // Replace with your image path
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <View style={styles.overlay}>
            {/* Gold OZ Title */}
            <View style={styles.absoluteGoldOZTitle}>
              <Text
                style={[
                  styles.headerText,
                  {
                    color: RED_FONT_COLOR,
                    fontFamily: "Manrope-Bold",
                    fontSize: 16,
                  },
                ]}
              >
                GOLD OZ
              </Text>
            </View>

            <View style={styles.priceContainer}>
              <View style={styles.verticalLine} />
              <View style={styles.priceColumn}>
                <Text style={[styles.label, styles.yellowText]}>BID</Text>
                <Text
                  style={[styles.price, styles.yellowText, { fontSize: 20 }]}
                >
                  2867.535
                </Text>
              </View>
              <View style={styles.priceColumn}>
                <Text style={[styles.label, styles.yellowText]}>ASK</Text>
                <Text
                  style={[styles.price, styles.yellowText, { fontSize: 20 }]}
                >
                  2867.918
                </Text>
              </View>
            </View>
          </View>
        </ImageBackground>
      </LinearGradient>

      {/* Silver Card */}
      <LinearGradient
        start={{ x: 0, y: 0 }} // Left side
        end={{ x: 1, y: 0 }} // Right side
        colors={["#B7B6B6", "#FCFBFC"]}
        style={styles.silverCard}
      >
        <ImageBackground
          source={require("../../assets/spiral.png")} // Replace with your image path
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          <View style={styles.overlay}>
            <View style={styles.absoluteOZTitle}>
              <Text style={[styles.headerText]}>SILVER OZ</Text>
            </View>
            <View
              style={[
                styles.verticalLine,
                {
                  backgroundColor: "#CFCFCF",
                  top: 20,
                  height: 60,
                },
              ]}
            ></View>
            <View style={styles.priceContainer}>
              <View style={styles.priceColumn}>
                <Text style={[styles.label, styles.silverText]}>BID</Text>
                <Text style={[styles.price]}>2867.535</Text>
              </View>
              <View style={styles.priceColumn}>
                <Text style={[styles.label, styles.silverText]}>ASK</Text>
                <Text style={[styles.price]}>2867.918</Text>
              </View>
            </View>
          </View>
        </ImageBackground>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // padding: 16,
    borderRadius: 12,
    backgroundColor: "#8B0000",
    height: 110,
    // justifyContent: "center",
    // alignItems: "center",
  },
  goldCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  absoluteOZTitle: {
    position: "absolute",
    top: -14,
    backgroundColor: "#920000",
    height: 34,
    // padding: 10,
    paddingHorizontal: 10,
    // paddingVertical: 9,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  absoluteGoldOZTitle: {
    position: "absolute",
    top: -20,
    backgroundColor: "#FFA62E",
    height: 45,
    // padding: 10,
    paddingHorizontal: 15,
    paddingVertical: 9,
    // paddingVertical: 9,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  silverCard: {
    backgroundColor: "#E8E8E8",
    marginTop: -10,
    height: 85,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    // padding: 16,
  },
  headerText: {
    fontSize: 12,
    // fontWeight: "bold",
    color: "#FFFFFF",
    // textAlign: "center",
    // marginBottom: 12,
  },
  silverText: {
    // color: "#333333",
    fontFamily: "Manrope-Medium",
    color: PRIMARY_FONT_COLOR,
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "center",
    // justifyContent: "space-between",
  },
  priceColumn: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 13,
  },
  label: {
    fontSize: 14,
    color: "#FFFFFF",
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontFamily: "Manrope-Bold",
    // fontWeight: "bold",
    color: PRIMARY_FONT_COLOR,
  },
  whiteText: {
    color: "#FFFFFF",
  },
  yellowText: {
    color: YELLOW_FONT_COLOR,
  },
  verticalLine: {
    position: "absolute",
    top: 4, // Adjust based on your layout
    left: "50%", // Center it horizontally
    width: StyleSheet.hairlineWidth, // Thin vertical line
    height: 70, // Adjust height based on spacing
    backgroundColor: "#C32323", // Change color as needed
    transform: [{ translateX: -1 }], // Adjust alignment precisely
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    position: "absolute",
    // borderRadius: 12, // Match the container radius
    // left: 0,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default PriceCard;
