import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  PRICE_DOWN_COLOR,
  PRICE_UP_COLOR,
  PRIMARY_FONT_COLOR,
  RED_FONT_COLOR,
  YELLOW_FONT_COLOR,
} from "@/constants";
import { MetalRates } from "@/app/root/(tabs)/home/home-index";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import { CustomRectangleLoader } from "../home/custom-loader";

interface PriceCardProps {
  rates: MetalRates | null;
  loading: boolean;
}

const PriceCard: React.FC<PriceCardProps> = ({ rates, loading = false }) => {
  let ouncePriceUSD = rates?.ouncePriceUsd;
  const [previousRates, setPreviousRates] = useState<MetalRates | undefined>(
    undefined
  );
  const [bidPriceIncreased, setBidPriceIncreased] = useState(false);
  const [bidPriceDecreased, setBidPriceDecreased] = useState(false);

  const [silverBidPriceIncreased, setSilverBidPriceIncreased] = useState(false);
  const [silverBidPriceDecreased, setSilverBidPriceDecreased] = useState(false);

  const [silverAskPriceIncreased, setSilverAskPriceIncreased] = useState(false);
  const [silverAskPriceDecreased, setSilverAskPriceDecreased] = useState(false);

  const [askPriceIncreased, setAskPriceIncreased] = useState(false);
  const [askPriceDecreased, setAskPriceDecreased] = useState(false);

  useEffect(() => {
    // Check if there are previous rates to compare
    if (
      rates &&
      previousRates?.hasOwnProperty("ouncePriceUsd") &&
      previousRates?.hasOwnProperty("silverOuncePriceUsd")
    ) {
      try {
        // Compare the current rates with the previous rates
        const hasBidPriceIncreased =
          rates?.ouncePriceUsd?.bid > previousRates?.ouncePriceUsd.bid;
        const hasBidPriceDecreased =
          rates?.ouncePriceUsd?.bid < previousRates?.ouncePriceUsd?.bid;
        const hasAskPriceIncreased =
          rates.ouncePriceUsd.ask > previousRates?.ouncePriceUsd.ask;
        const hasAskPriceDecreased =
          rates.ouncePriceUsd.ask < previousRates?.ouncePriceUsd.ask;

        // Update state based on changes
        setBidPriceIncreased(hasBidPriceIncreased);
        setBidPriceDecreased(hasBidPriceDecreased);
        setAskPriceIncreased(hasAskPriceIncreased);
        setAskPriceDecreased(hasAskPriceDecreased);

        const hasSilverBidPriceIncreased =
          rates.silverOuncePriceUsd.bid >
          previousRates?.silverOuncePriceUsd.bid;
        const hasSilverBidPriceDecreased =
          rates.silverOuncePriceUsd.bid <
          previousRates?.silverOuncePriceUsd.bid;
        const hasSilverAskPriceIncreased =
          rates.silverOuncePriceUsd.ask >
          previousRates?.silverOuncePriceUsd.ask;
        const hasSilverAskPriceDecreased =
          rates.silverOuncePriceUsd.ask <
          previousRates?.silverOuncePriceUsd.ask;

        // Update state based on changes
        setSilverBidPriceIncreased(hasSilverBidPriceIncreased);
        setSilverBidPriceDecreased(hasSilverBidPriceDecreased);
        setSilverAskPriceIncreased(hasSilverAskPriceIncreased);
        setSilverAskPriceDecreased(hasSilverAskPriceDecreased);

        // Set the current rates as previousRates for the next comparison
        setPreviousRates(rates);

        const resetTimeout = setTimeout(() => {
          setBidPriceIncreased(false);
          setBidPriceDecreased(false);
          setAskPriceIncreased(false);
          setAskPriceDecreased(false);
        }, 2500);

        // Clear the timeout when the component is unmounted or when rates change
        return () => clearTimeout(resetTimeout);
      } catch (e) {
        console.log(e, "errro");
      }
    } else {
      if (rates) {
        setPreviousRates(rates);
      }
    }
  }, [rates]);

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
              {!loading && rates?.ouncePriceUsd?.bid ? (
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
              ) : (
                <CustomRectangleLoader
                  style={{ width: 83, height: 25, borderRadius: 8 }}
                  colors={["#A96100", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                />
              )}
            </View>

            <View style={styles.priceContainer}>
              <View style={styles.verticalLine} />
              <View style={styles.priceColumn}>
                {!loading && rates?.ouncePriceUsd?.bid ? (
                  <Text style={[styles.label, styles.yellowText]}>BID</Text>
                ) : (
                  <CustomRectangleLoader
                    style={{
                      width: 108,
                      height: 20,
                      borderRadius: 8,
                    }}
                    colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
                <View
                  style={[
                    styles.priceBg,
                    !loading && bidPriceIncreased && styles.priceUpBg,
                    !loading && bidPriceDecreased && styles.priceDownBg,
                  ]}
                >
                  {!loading && rates ? (
                    <Text
                      style={[
                        styles.price,
                        styles.yellowText,
                        { fontSize: 20, lineHeight: 25 },
                        bidPriceIncreased && styles.priceFont,
                        bidPriceDecreased && styles.priceFont,
                      ]}
                    >
                      {rates?.ouncePriceUsd?.bid}
                    </Text>
                  ) : (
                    <CustomRectangleLoader
                      style={{ width: 108, height: 28, borderRadius: 8 }}
                      colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                    />
                  )}
                </View>
              </View>
              <View style={styles.priceColumn}>
                {!loading && rates?.ouncePriceUsd?.bid ? (
                  <Text style={[styles.label, styles.yellowText]}>ASK</Text>
                ) : (
                  <CustomRectangleLoader
                    style={{
                      width: 108,
                      height: 20,
                      borderRadius: 8,
                    }}
                    colors={["#751B00", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
                <View
                  style={[
                    styles.priceBg,
                    !loading && askPriceIncreased && styles.priceUpBg,
                    !loading && askPriceDecreased && styles.priceDownBg,
                  ]}
                >
                  {!loading && rates ? (
                    <Text
                      style={[
                        styles.price,
                        styles.yellowText,
                        { fontSize: 20, lineHeight: 25 },
                        askPriceDecreased && styles.priceFont,
                        askPriceIncreased && styles.priceFont,
                      ]}
                    >
                      {rates?.ouncePriceUsd?.ask}
                    </Text>
                  ) : (
                    <CustomRectangleLoader
                      style={{ width: 108, height: 28, borderRadius: 8 }}
                      colors={["#751B00", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                    />
                  )}
                </View>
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
              {!loading && rates?.silverOuncePriceUsd?.bid ? (
                <Text
                  style={[
                    styles.headerText,
                    {
                      fontFamily: "Manrope-Bold",
                    },
                  ]}
                >
                  SILVER OZ
                </Text>
              ) : (
                <CustomRectangleLoader
                  style={{ width: 51, height: 15, borderRadius: 8 }}
                  colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                />
              )}
              {/* <Text style={[styles.headerText]}>SILVER OZ</Text> */}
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
                {!loading && rates?.silverOuncePriceUsd?.bid ? (
                  <Text style={[styles.label, styles.silverText]}>BID</Text>
                ) : (
                  <CustomRectangleLoader
                    style={{
                      width: 108,
                      height: 20,
                      borderRadius: 8,
                      marginBottom: 2,
                    }}
                    colors={["#949494", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
                {!loading && rates ? (
                  <Text
                    style={[
                      styles.price,
                      {
                        fontSize: 20,
                      },
                      silverBidPriceIncreased && { color: PRICE_UP_COLOR },
                      silverBidPriceDecreased && { color: PRICE_DOWN_COLOR },
                    ]}
                  >
                    {rates?.silverOuncePriceUsd?.bid}
                  </Text>
                ) : (
                  <CustomRectangleLoader
                    style={{ width: 108, height: 28, borderRadius: 8 }}
                    colors={["#949494", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
              </View>
              <View style={styles.priceColumn}>
                {!loading && rates?.silverOuncePriceUsd?.ask ? (
                  <Text style={[styles.label, styles.silverText]}>ASK</Text>
                ) : (
                  <CustomRectangleLoader
                    style={{
                      width: 108,
                      height: 20,
                      borderRadius: 8,
                      marginBottom: 2,
                    }}
                    colors={["#949494", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
                {!loading && rates ? (
                  <Text
                    style={[
                      styles.price,
                      { fontSize: 20 },
                      silverBidPriceIncreased && { color: PRICE_UP_COLOR },
                      silverBidPriceDecreased && { color: PRICE_DOWN_COLOR },
                    ]}
                  >
                    {rates?.silverOuncePriceUsd?.ask}
                  </Text>
                ) : (
                  <CustomRectangleLoader
                    style={{ width: 108, height: 28, borderRadius: 8 }}
                    colors={["#949494", "rgba(255, 169, 169, 0.03)"]} // Optional, these are the default colors
                  />
                )}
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
    overflow: "visible",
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
    // width: 76,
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
    width: 106,
    height: 42,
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
    top: -7, // Adjust based on your layout
    left: "50%", // Center it horizontally
    width: StyleSheet.hairlineWidth * 5, // Thin vertical line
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
    overflow: "visible",
  },
  priceUpBg: {
    backgroundColor: PRICE_UP_COLOR,
  },
  priceDownBg: {
    backgroundColor: PRICE_DOWN_COLOR,
  },
  priceBg: {
    paddingVertical: 2,
    paddingHorizontal: 9,
  },
  priceFont: {
    color: "#FFFFFF",
  },
});

export default PriceCard;
