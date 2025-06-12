import React, { useEffect, useRef, useState } from "react";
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
  const [displayedRates, setDisplayedRates] = useState<MetalRates | null>(null);
  const liveRatesRef = useRef<MetalRates | null>(null);
  const [priceChanges, setPriceChanges] = useState({
    bidPriceIncreased: false,
    bidPriceDecreased: false,
    askPriceIncreased: false,
    askPriceDecreased: false,
    silverBidPriceIncreased: false,
    silverBidPriceDecreased: false,
    silverAskPriceIncreased: false,
    silverAskPriceDecreased: false,
  });

  const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update the ref with the latest rates
  useEffect(() => {
    if (rates) {
      liveRatesRef.current = rates;
    }
  }, [rates]);

  // Throttle UI updates (e.g., update every 100ms)
  useEffect(() => {
    const interval = setInterval(() => {
      if (liveRatesRef.current) {
        const newRates = liveRatesRef.current;

        // Compare new rates with displayed rates to detect changes
        if (displayedRates) {
          setPriceChanges({
            bidPriceIncreased:
              newRates.ouncePriceUsd?.bid > displayedRates.ouncePriceUsd?.bid,
            bidPriceDecreased:
              newRates.ouncePriceUsd?.bid < displayedRates.ouncePriceUsd?.bid,
            askPriceIncreased:
              newRates.ouncePriceUsd?.ask > displayedRates.ouncePriceUsd?.ask,
            askPriceDecreased:
              newRates.ouncePriceUsd?.ask < displayedRates.ouncePriceUsd?.ask,
            silverBidPriceIncreased:
              newRates.silverOuncePriceUsd?.bid >
              displayedRates.silverOuncePriceUsd?.bid,
            silverBidPriceDecreased:
              newRates.silverOuncePriceUsd?.bid <
              displayedRates.silverOuncePriceUsd?.bid,
            silverAskPriceIncreased:
              newRates.silverOuncePriceUsd?.ask >
              displayedRates.silverOuncePriceUsd?.ask,
            silverAskPriceDecreased:
              newRates.silverOuncePriceUsd?.ask <
              displayedRates.silverOuncePriceUsd?.ask,
          });

          // Clear any existing timeout before setting a new one
          if (resetTimeoutRef.current) {
            clearTimeout(resetTimeoutRef.current);
          }

          // Reset price change indicators after 3.5 seconds
          resetTimeoutRef.current = setTimeout(() => {
            setPriceChanges({
              bidPriceIncreased: false,
              bidPriceDecreased: false,
              askPriceIncreased: false,
              askPriceDecreased: false,
              silverBidPriceIncreased: false,
              silverBidPriceDecreased: false,
              silverAskPriceIncreased: false,
              silverAskPriceDecreased: false,
            });
          }, 3500);
        }

        // Update the displayed rates
        setDisplayedRates(newRates);
      }
    }, 100);

    return () => {
      clearInterval(interval);
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, [displayedRates]);

  return (
    <View>
      {/* Gold Card with Wrapper */}
      <View style={styles.goldCardWrapper}>
        {/* Absolute positioned title outside the gradient container */}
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
              colors={["#A96100", "rgba(255, 169, 169, 0.03)"]}
            />
          )}
        </View>

        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={["#500000", "#B13309"]}
          style={styles.container}
        >
          <ImageBackground
            source={require("../../assets/spiral.png")}
            style={[styles.backgroundImage, { borderRadius: 12 }]}
            resizeMode="cover"
          >
            <View style={styles.overlay}>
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
                      colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]}
                    />
                  )}
                  <View
                    style={[
                      styles.priceBg,
                      !loading &&
                        priceChanges?.bidPriceIncreased &&
                        styles.priceUpBg,
                      !loading &&
                        priceChanges?.bidPriceDecreased &&
                        styles.priceDownBg,
                    ]}
                  >
                    {!loading && rates ? (
                      <Text
                        style={[
                          styles.price,
                          styles.yellowText,
                          { fontSize: 20, lineHeight: 25 },
                          priceChanges?.bidPriceIncreased && styles.priceFont,
                          priceChanges?.bidPriceDecreased && styles.priceFont,
                        ]}
                      >
                        {rates?.ouncePriceUsd?.bid}
                      </Text>
                    ) : (
                      <CustomRectangleLoader
                        style={{ width: 108, height: 28, borderRadius: 8 }}
                        colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]}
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
                      colors={["#751B00", "rgba(255, 169, 169, 0.03)"]}
                    />
                  )}
                  <View
                    style={[
                      styles.priceBg,
                      !loading &&
                        priceChanges?.askPriceIncreased &&
                        styles.priceUpBg,
                      !loading &&
                        priceChanges?.askPriceDecreased &&
                        styles.priceDownBg,
                    ]}
                  >
                    {!loading && rates ? (
                      <Text
                        style={[
                          styles.price,
                          styles.yellowText,
                          { fontSize: 20, lineHeight: 25 },
                          priceChanges?.askPriceDecreased && styles.priceFont,
                          priceChanges?.askPriceIncreased && styles.priceFont,
                        ]}
                      >
                        {rates?.ouncePriceUsd?.ask}
                      </Text>
                    ) : (
                      <CustomRectangleLoader
                        style={{ width: 108, height: 28, borderRadius: 8 }}
                        colors={["#751B00", "rgba(255, 169, 169, 0.03)"]}
                      />
                    )}
                  </View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </LinearGradient>
      </View>

      {/* Silver Card with Wrapper */}
      <View style={styles.silverCardWrapper}>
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
              colors={["#4C0000", "rgba(255, 169, 169, 0.03)"]}
            />
          )}
        </View>

        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={["#B7B6B6", "#FCFBFC"]}
          style={styles.silverCard}
        >
          <ImageBackground
            source={require("../../assets/spiral.png")}
            style={[styles.backgroundImage, { borderRadius: 12 }]}
            resizeMode="cover"
          >
            <View style={styles.overlay}>
              <View
                style={[
                  styles.verticalLine,
                  {
                    backgroundColor: "#CFCFCF",
                    top: 20,
                    height: 60,
                  },
                ]}
              />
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
                      colors={["#949494", "rgba(255, 169, 169, 0.03)"]}
                    />
                  )}
                  {!loading && rates ? (
                    <Text
                      style={[
                        styles.price,
                        {
                          fontSize: 20,
                        },
                        priceChanges?.silverBidPriceIncreased && {
                          color: PRICE_UP_COLOR,
                        },
                        priceChanges?.silverBidPriceDecreased && {
                          color: PRICE_DOWN_COLOR,
                        },
                      ]}
                    >
                      {rates?.silverOuncePriceUsd?.bid}
                    </Text>
                  ) : (
                    <CustomRectangleLoader
                      style={{ width: 108, height: 28, borderRadius: 8 }}
                      colors={["#949494", "rgba(255, 169, 169, 0.03)"]}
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
                      colors={["#949494", "rgba(255, 169, 169, 0.03)"]}
                    />
                  )}
                  {!loading && rates ? (
                    <Text
                      style={[
                        styles.price,
                        { fontSize: 20 },
                        priceChanges?.silverAskPriceIncreased && {
                          color: PRICE_UP_COLOR,
                        },
                        priceChanges?.silverAskPriceDecreased && {
                          color: PRICE_DOWN_COLOR,
                        },
                      ]}
                    >
                      {rates?.silverOuncePriceUsd?.ask}
                    </Text>
                  ) : (
                    <CustomRectangleLoader
                      style={{ width: 108, height: 28, borderRadius: 8 }}
                      colors={["#949494", "rgba(255, 169, 169, 0.03)"]}
                    />
                  )}
                </View>
              </View>
            </View>
          </ImageBackground>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({

  // goldCardWrapper: {
  //   marginBottom: 8,
  //   paddingTop: 22, // Space for the absolute title
  // },
  // silverCardWrapper: {
  //   marginTop: -12, // Increased negative margin to make cards touch
  //   paddingTop: 16, // Space for the absolute title
  // },

	goldCardWrapper: {
    // marginBottom: 8,
    paddingTop: 22, // Space for the absolute title
  },
  silverCardWrapper: {
    marginTop: -24, // Negative margin equal to gold card marginBottom + silver paddingTop
    paddingTop: 16, // Space for the absolute title
  },

  // Original container styles with overflow fixed
  container: {
    borderRadius: 12,
    backgroundColor: "#8B0000",
    height: 110,
    overflow: "hidden", // Changed back to hidden to maintain border radius
  },

  goldCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },

  // Updated absolute positioning styles
  // absoluteOZTitle: {
  //   position: "absolute",
  //   top: 0, // Adjusted since it's now relative to wrapper
  //   left: "50%", // Added left positioning
  //   backgroundColor: "#920000",
  //   height: 34,
  //   paddingHorizontal: 10,
  //   borderRadius: 13,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   zIndex: 10, // Ensure it's above other elements
  // },
//
// absoluteOZTitle: {
//     position: "absolute",
//     top: 0, // Adjusted since it's now relative to wrapper
//     left: "50%", // Center horizontally
//     transform: [{ translateX: -37.5 }], // Half of width (75/2) to center perfectly
//     backgroundColor: "#920000",
//     width: 75, // Set explicit width for better centering
//     height: 34,
//     paddingHorizontal: 10,
//     borderRadius: 13,
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 10, // Ensure it's above other elements
//   },

	absoluteOZTitle: {
  position: "absolute",
  top: 0,
  left: "50%",
  transform: [{ translateX: -50 }], // Adjust for new width (100/2)
  backgroundColor: "#920000",
  width: 100, // Increased width
  height: 34,
  paddingHorizontal: 10,
  borderRadius: 13,
  justifyContent: "center",
  alignItems: "center",
  zIndex: 10,
},

  absoluteGoldOZTitle: {
    position: "absolute",
    top: 0, // Adjusted since it's now relative to wrapper
    left: "50%", // Center horizontally
    transform: [{ translateX: -53 }], // Half of width (106/2) to center perfectly
    backgroundColor: "#FFA62E",
    width: 106,
    height: 42,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10, // Ensure it's above other elements
  },

  silverCard: {
    backgroundColor: "#E8E8E8",
    height: 85,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden", // Changed back to hidden
  },
  headerText: {
    fontSize: 12,
    color: "#FFFFFF",
  },
  silverText: {
    fontFamily: "Manrope-Medium",
    color: PRIMARY_FONT_COLOR,
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "center",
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
    top: -7,
    left: "50%",
    width: StyleSheet.hairlineWidth * 5,
    height: 70,
    backgroundColor: "#C32323",
    transform: [{ translateX: -1 }],
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    position: "absolute",
    borderRadius: 12,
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
