import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import {
  BOX_BACKGROUND_COLOR,
  BOX_BORDER_COLOR,
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  LINE_COLOR,
  PRIMARY_TEXT_COLOR,
} from "../../constants";
import PriceLoader from "./loader";
import {
  GoldOzPricingProps,
  MetalRates,
} from "../../app/root/(tabs)/home/home-index";
import { GoldLoader } from "./custom-home-loader";

const GoldOzPricing: React.FC<GoldOzPricingProps> = ({ rates }) => {
  let ouncePriceUSD = rates?.ouncePriceUsd;

  const [previousRates, setPreviousRates] = useState<MetalRates | undefined>(
    undefined
  );
  const [bidPriceIncreased, setBidPriceIncreased] = useState(false);
  const [bidPriceDecreased, setBidPriceDecreased] = useState(false);

  const [askPriceIncreased, setAskPriceIncreased] = useState(false);
  const [askPriceDecreased, setAskPriceDecreased] = useState(false);

  useEffect(() => {
    // Check if there are previous rates to compare
    if (previousRates?.hasOwnProperty("ouncePriceUsd")) {
      try {
        // Compare the current rates with the previous rates
        const hasBidPriceIncreased =
          rates.ouncePriceUsd.bid > previousRates?.ouncePriceUsd.bid;
        const hasBidPriceDecreased =
          rates.ouncePriceUsd.bid < previousRates?.ouncePriceUsd.bid;
        const hasAskPriceIncreased =
          rates.ouncePriceUsd.ask > previousRates?.ouncePriceUsd.ask;
        const hasAskPriceDecreased =
          rates.ouncePriceUsd.ask < previousRates?.ouncePriceUsd.ask;

        // Update state based on changes
        setBidPriceIncreased(hasBidPriceIncreased);
        setBidPriceDecreased(hasBidPriceDecreased);
        setAskPriceIncreased(hasAskPriceIncreased);
        setAskPriceDecreased(hasAskPriceDecreased);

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
      setPreviousRates(rates);
    }
  }, [rates]);

  return ouncePriceUSD?.bid ? (
    <View style={styles.container}>
      <View style={styles.leftPart}>
        <Text style={[styles.goldTitleText, styles.goldTitleTextExtraBold]}>
          Gold OZ
        </Text>
      </View>
      <View style={styles.rightPart}>
        <View style={styles.buyContainer}>
          <View
            style={[
              styles.viewFlex,
              {
                paddingBottom: 3,
              },
            ]}
          >
            <Text style={[styles.goldTitleText, styles.goldTitleTextBold]}>
              BID
            </Text>
          </View>
          <View style={styles.buyPriceContainer}>
            {ouncePriceUSD?.bid > 0 ? (
              <View
                style={[
                  styles.priceContainer,
                  {
                    backgroundColor: bidPriceIncreased
                      ? "#00702D"
                      : bidPriceDecreased
                      ? "#910000"
                      : "transparent",
                    borderRadius: 5,
                    paddingVertical: 4,
                    paddingHorizontal: 4,
                  },
                ]}
              >
                <Text
                  style={[styles.goldTitleText, styles.goldTitleTextSemiBold]}
                >
                  $ {ouncePriceUSD?.bid}
                </Text>
              </View>
            ) : (
              <PriceLoader />
            )}
          </View>
        </View>
        <View style={styles.sellContainer}>
          <View
            style={[
              styles.viewFlex,
              {
                paddingVertical: 4,
              },
            ]}
          >
            <Text
              style={[
                styles.goldTitleText,
                styles.goldTitleTextBold,
                {
                  paddingTop: 6,
                },
              ]}
            >
              ASK
            </Text>
          </View>
          <View style={styles.viewFlexDirection}>
            {ouncePriceUSD?.ask > 0 ? (
              <View
                style={[
                  styles.priceContainer,
                  {
                    backgroundColor: askPriceIncreased
                      ? "#00702D"
                      : askPriceDecreased
                      ? "#910000"
                      : "transparent",
                    borderRadius: 5,
                    paddingVertical: 4,
                    paddingHorizontal: 4,
                    marginTop: 3,
                  },
                ]}
              >
                <Text
                  style={[styles.goldTitleText, styles.goldTitleTextSemiBold]}
                >
                  $ {ouncePriceUSD?.ask}
                </Text>
              </View>
            ) : (
              <PriceLoader />
            )}
          </View>
        </View>
      </View>
    </View>
  ) : (
    <View>
      <GoldLoader />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 13,
    height: 110,
    paddingHorizontal: 8,
    marginTop: "8%",
  },
  leftPart: {
    flex: 0.3,
    borderTopLeftRadius: 11,
    borderBottomLeftRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: CARD_BACKGROUND_COLOR,
    borderWidth: 0.4,
    borderRightWidth: 0,
    borderColor: CARD_BORDER_COLOR,
    borderRightColor: CARD_BACKGROUND_COLOR,
    marginRight: -2,
  },
  rightPart: {
    flex: 0.7,
    borderTopRightRadius: 11,
    borderBottomRightRadius: 11,

    backgroundColor: CARD_BACKGROUND_COLOR,
    flexDirection: "column",
    paddingRight: 20,
    borderWidth: 0.4,
    borderLeftWidth: 0,
    borderLeftColor: CARD_BACKGROUND_COLOR,
    borderColor: CARD_BORDER_COLOR,
  },
  buyContainer: {
    flex: 0.5,
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: LINE_COLOR,
    justifyContent: "space-between",
    paddingBottom: 10,
    alignItems: "flex-end",
    // backgroundColor:"red"
  },
  sellContainer: {
    flex: 0.5,
    flexDirection: "row",

    justifyContent: "space-between",
    paddingTop: 10,
    alignItems: "flex-start",
  },

  liveRateHeaderText: {
    fontFamily: "Nunito-Bold",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 18,
  },
  dateText: {
    fontFamily: "Nunito-Meidum",
    color: PRIMARY_TEXT_COLOR,
    fontSize: 13,
    marginTop: 2,
  },
  goldTitleText: {
    color: PRIMARY_TEXT_COLOR,
    fontSize: 16,
    // fontFamily: "Nunito-Black",
  },
  buyPriceContainer: {
    flex: 0.4,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  priceContainer: {
    //padding: 2.5,
    minWidth: 64,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor will be set dynamically
  },

  viewFlexDirection: {
    flex: 0.4,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  viewFlex: {
    flex: 0.3,
    paddingLeft: 10,
    //paddingVertical: 4,
  },
  goldTitleTextBold: {
    fontSize: 15,
    lineHeight: 15,
    marginLeft: 10,
    fontFamily: "OpenSans-Bold",
  },

  goldTitleTextSemiBold: {
    fontFamily: "OpenSans-SemiBold",
    fontSize: 15,
    lineHeight: 17,
  },
  goldTitleTextExtraBold: {
    fontFamily: "OpenSans-ExtraBold",
  },
});

export default GoldOzPricing;
