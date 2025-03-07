import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import {
  PRICE_CHART_COLOR,
  PRICE_DOWN_COLOR,
  PRICE_UP_COLOR,
  PRIMARY_FONT_COLOR,
  YELLOW_BORDER_COLOR,
  YELLOW_COLOR,
} from "../../constants";
import {
  GoldOzPricingProps,
  MetalRates,
} from "../../app/root/(tabs)/home/home-index";
import PriceChartLoader from "./price-chart-loader";
import { CustomRectangleLoader } from "./custom-loader";

// Define a type for the keys of MetalRates
type MetalRatesKeys = keyof MetalRates;
export interface PriceChartProps {
  rates: MetalRates;
  loading: boolean;
}

const PriceChart: React.FC<PriceChartProps> = ({ rates, loading = false }) => {
  const [isLoading, setIsLoading] = React.useState(true);

  const [previousRates, setPreviousRates] = useState<MetalRates | undefined>(
    undefined
  );
  const [priceChanges, setPriceChanges] = useState<{
    [key in keyof MetalRates]: {
      bidIncreased: boolean;
      bidDecreased: boolean;
      askIncreased: boolean;
      askDecreased: boolean;
    };
  }>({
    gramPrice: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
    gramNineOneSix: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
    nineNineFive: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
    ouncePriceUsd: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
    tripleNinePointFive: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
    ttbPrice: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },

    silverOuncePriceUsd: {
      bidIncreased: false,
      bidDecreased: false,
      askIncreased: false,
      askDecreased: false,
    },
  });

  useEffect(() => {
    if (rates) {
      setIsLoading(false);
    }
  }, [rates]);

  useEffect(() => {
    // Check if there are previous rates to compare
    if (rates && previousRates) {
      try {
        const newPriceChanges: {
          [key in keyof MetalRates]?: {
            bidIncreased: boolean;
            bidDecreased: boolean;
            askIncreased: boolean;
            askDecreased: boolean;
          };
        } = {};

        // Iterate over the keys of the rates object
        Object.keys(rates).forEach((key) => {
          const typedKey = key as keyof MetalRates;
          if (rates[typedKey] && previousRates[typedKey]) {
            const rate = rates[typedKey];
            const previousRate = previousRates[typedKey];

            // Compare bid and ask prices
            newPriceChanges[typedKey] = {
              bidIncreased: rate.bid > previousRate.bid,
              bidDecreased: rate.bid < previousRate.bid,
              askIncreased: rate.ask > previousRate.ask,
              askDecreased: rate.ask < previousRate.ask,
            };
          }
        });

        // Set the new price changes state
        setPriceChanges((prevState) => ({
          ...prevState,
          ...newPriceChanges,
        }));

        // Set the current rates as previousRates for the next comparison
        setPreviousRates(rates);

        const resetTimeout = setTimeout(() => {
          setPriceChanges((prevState) => {
            const resetState: {
              [key in keyof MetalRates]: {
                bidIncreased: boolean;
                bidDecreased: boolean;
                askIncreased: boolean;
                askDecreased: boolean;
              };
            } = {} as any;
            Object.keys(prevState).forEach((key) => {
              resetState[key as keyof MetalRates] = {
                bidIncreased: false,
                bidDecreased: false,
                askIncreased: false,
                askDecreased: false,
              };
            });
            return resetState;
          });
        }, 2500);

        // Clear the timeout when the component is unmounted or when rates change
        return () => clearTimeout(resetTimeout);
      } catch (e) {
        console.log(e, "error");
      }
    } else {
      if (rates) {
        setPreviousRates(rates);
      }
    }
  }, [rates]);

  if (isLoading || loading) {
    return <PriceChartLoader />;
  }

  const thetaKeys: MetalRatesKeys[] = rates
    ? (Object.keys(rates) as MetalRatesKeys[])
    : [];

  const filteredThetaKeys = thetaKeys.filter(
    (theta) => theta !== "ouncePriceUsd"
  );

  // Helper function to get color for price change
  const getPriceChangeColor = (isIncreased: boolean, isDecreased: boolean) => {
    if (isIncreased) return PRICE_UP_COLOR; // Green for increase
    if (isDecreased) return PRICE_DOWN_COLOR; // Red for decrease
    return "black"; // Default color
  };

  return filteredThetaKeys?.length > 0 ? (
    <View style={styles.container}>
      <View style={styles.singleLineFirst}>
        <View style={styles.metalColumn}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            METAL
          </Text>
        </View>
        <View style={styles.verticalLine} />
        <View style={styles.bidContainer}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            BID(AED)
          </Text>
        </View>
        <View style={styles.verticalLine} />
        <View style={styles.askContainer}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            ASK(AED)
          </Text>
        </View>
      </View>
      {filteredThetaKeys.slice(0, 5).map((theta, index) => (
        <View key={index} style={styles.singleLine}>
          <View style={styles.metalColumn}>
            <Text style={[styles.goldTitleText, styles.goldTitleTextRegular]}>
              {theta == "gramPrice"
                ? "GRAM"
                : theta == "ttbPrice"
                ? "TTB"
                : theta == "nineNineFive"
                ? "995"
                : theta == "tripleNinePointFive"
                ? "999.5"
                : "GRAM"}
            </Text>
            <Text style={[styles.goldTitleText, styles.subTitleText]}>
              {theta == "gramPrice"
                ? " 24k"
                : theta == "ttbPrice"
                ? ""
                : theta == "nineNineFive"
                ? ""
                : theta == "tripleNinePointFive"
                ? ""
                : "22K"}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.bidContainer}>
            <Text
              style={[
                styles.goldTitleText,
                styles.goldTitleTextRegular,
                {
                  color: getPriceChangeColor(
                    priceChanges[theta]?.bidIncreased ?? false,
                    priceChanges[theta]?.bidDecreased ?? false
                  ),
                },
              ]}
            >
              {rates[theta].bid}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.askContainer}>
            <Text
              style={[
                styles.goldTitleText,
                styles.goldTitleTextRegular,
                {
                  color: getPriceChangeColor(
                    priceChanges[theta]?.askIncreased ?? false,
                    priceChanges[theta]?.askDecreased ?? false
                  ),
                },
              ]}
            >
              {rates[theta].ask}
            </Text>
          </View>
        </View>
      ))}
    </View>
  ) : (
    <PriceChartLoader />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    borderRadius: 13,
    minHeight: "35%",
    marginTop: 20,
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    paddingVertical: 20,
  },
  singleLineFirst: {
    flexDirection: "row",
    paddingVertical: 5,
    backgroundColor: YELLOW_COLOR,
    height: "20%",
    // borderWidth: 0.4,
    // borderColor: CARD_BORDER_COLOR,
    maxHeight: 54,
    borderRadius: 13,
    alignItems: "center",
    paddingLeft: 40,
    marginBottom: 9,
  },
  singleLine: {
    flexDirection: "row",
    paddingVertical: 5,
    backgroundColor: PRICE_CHART_COLOR,
    height: "20%",
    // borderWidth: 0.4,
    // borderColor: CARD_BORDER_COLOR,
    maxHeight: 51,
    borderRadius: 13,
    alignItems: "center",
    paddingLeft: 40,
    marginBottom: 2,
  },
  metalColumn: {
    flex: 0.6,
    flexDirection: "row",
    // justifyContent: "center",
    // alignItems: "center",
    //flex: 1
  },
  verticalLine: {
    width: 1,
    height: "80%",
    backgroundColor: YELLOW_BORDER_COLOR,
    marginHorizontal: 10,
  },
  goldTitleText: {
    color: PRIMARY_FONT_COLOR,
    fontSize: 14,
    fontFamily: "Manrope-Bold",
    textTransform: "uppercase",
  },
  subTitleText: {
    color: PRIMARY_FONT_COLOR,
    fontSize: 10,
    fontFamily: "Manrope-Medium",
    textTransform: "uppercase",
    alignSelf: "flex-end",
    marginBottom: 2,
    marginLeft: 2,
  },
  bidContainer: {
    flex: 1,
    alignItems: "center",
  },
  askContainer: {
    flex: 1,
    alignItems: "center",
  },
  goldTitleTextBold: {
    fontFamily: "Manrope-ExtraBold",
    fontSize: 14,
  },
  goldTitleTextRegular: {
    fontFamily: "Manrope-Bold",
  },
});

export default PriceChart;
