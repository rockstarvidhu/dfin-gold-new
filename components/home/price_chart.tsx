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

        Object.keys(rates).forEach((key) => {
          const typedKey = key as keyof MetalRates;
          if (rates[typedKey] && previousRates[typedKey]) {
            const rate = rates[typedKey];
            const previousRate = previousRates[typedKey];

            newPriceChanges[typedKey] = {
              bidIncreased: rate.bid > previousRate.bid,
              bidDecreased: rate.bid < previousRate.bid,
              askIncreased: rate.ask > previousRate.ask,
              askDecreased: rate.ask < previousRate.ask,
            };
          }
        });

        setPriceChanges((prevState) => ({
          ...prevState,
          ...newPriceChanges,
        }));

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

  const getPriceChangeColor = (isIncreased: boolean, isDecreased: boolean) => {
    if (isIncreased) return PRICE_UP_COLOR;
    if (isDecreased) return PRICE_DOWN_COLOR;
    return "#4D4D4D";
  };

  return filteredThetaKeys?.length > 0 ? (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.singleLineFirst}>
        <View style={styles.column}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            METAL
          </Text>
        </View>
        <View style={styles.verticalLine} />
        <View style={styles.column}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            BID (AED)
          </Text>
        </View>
        <View style={styles.verticalLine} />
        <View style={styles.column}>
          <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
            ASK (AED)
          </Text>
        </View>
      </View>

      {/* Data Rows */}
      {filteredThetaKeys.slice(0, 5).map((theta, index) => (
        <View key={index} style={styles.singleLine}>
          <View style={styles.column}>
            <Text style={styles.goldTitleText}>
              {theta === "gramPrice" || theta === "gramNineOneSix" ? (
                <>
                  GRAM <Text style={styles.subTitleText}> {theta === "gramPrice" ? "24K" : "22K"}</Text>
                </>
              ) : theta === "ttbPrice" ? (
                "TTB"
              ) : theta === "nineNineFive" ? (
                "995"
              ) : theta === "tripleNinePointFive" ? (
                "999.5"
              ) : (
                <>
                  GRAM <Text style={styles.subTitleText}>22K</Text>
                </>
              )}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.column}>
            <Text
              style={[
                styles.goldTitleText,
                {
                  color: getPriceChangeColor(
                    priceChanges[theta]?.bidIncreased ?? false,
                    priceChanges[theta]?.bidDecreased ?? false
                  ),
                },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8} // Minimum font size scale
            >
              {rates[theta].bid}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.column}>
            <Text
              style={[
                styles.goldTitleText,
                {
                  color: getPriceChangeColor(
                    priceChanges[theta]?.askIncreased ?? false,
                    priceChanges[theta]?.askDecreased ?? false
                  ),
                },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8} // Minimum font size scale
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
    paddingVertical: 20,
  },
  singleLineFirst: {
    flexDirection: "row",
    paddingVertical: 5,
    backgroundColor: YELLOW_COLOR,
    height: "20%",
    maxHeight: 54,
    borderRadius: 13,
    alignItems: "center",
    marginBottom: 9,
  },
  singleLine: {
    flexDirection: "row",
    paddingVertical: 5,
    backgroundColor: PRICE_CHART_COLOR,
    height: "20%",
    maxHeight: 51,
    borderRadius: 13,
    alignItems: "center",
    marginBottom: 2,
  },
  column: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  verticalLine: {
    width: 1,
    height: "80%",
    backgroundColor: YELLOW_BORDER_COLOR,
  },
  goldTitleText: {
    color: "#4D4D4D", // Updated font color
    fontSize: 15,
    fontFamily: "Manrope-Bold",
    textTransform: "uppercase",
  },
  subTitleText: {
    color: "#4D4D4D", // Updated font color
    fontSize: 10,
    fontFamily: "Manrope-Medium",
    textTransform: "uppercase",
  },
  goldTitleTextBold: {
    fontFamily: "Manrope-ExtraBold",
    fontSize: 14,
    color: "#4D4D4D", // Updated font color
  },
});

export default PriceChart;
