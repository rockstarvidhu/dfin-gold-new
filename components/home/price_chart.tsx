import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect } from "react";
import {
  BOX_BACKGROUND_COLOR,
  CARD_BACKGROUND_COLOR,
  CARD_BORDER_COLOR,
  PRIMARY_BACKGROUND_COLOR,
  PRIMARY_TEXT_COLOR,
} from "../../constants";
import {
  GoldOzPricingProps,
  MetalRates,
} from "../../app/root/(tabs)/home/home-index";
import CustomHomeLoader, { GoldLoader } from "./custom-home-loader";
import CustomDrawerContent from "../drawer/custom-drawer";

// Define a type for the keys of MetalRates
type MetalRatesKeys = keyof MetalRates;

const PriceChart: React.FC<GoldOzPricingProps> = ({ rates }) => {
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    if (rates) {
      setIsLoading(false);
    }
  }, [rates]);

  if (isLoading) {
    return <CustomHomeLoader />;
  }

  const thetaKeys: MetalRatesKeys[] = Object.keys(rates) as MetalRatesKeys[];
  const filteredThetaKeys = thetaKeys.filter(
    (theta) => theta !== "ouncePriceUsd"
  );

  return filteredThetaKeys?.length > 0 ? (
    <View style={styles.container}>
      <View style={styles.singleLine}>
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
      {filteredThetaKeys.map((theta, index) => (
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
                      : "Silver OZ"}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.bidContainer}>
            <Text style={[styles.goldTitleText, styles.goldTitleTextRegular]}>
              {rates[theta].bid}
            </Text>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.askContainer}>
            <Text style={[styles.goldTitleText, styles.goldTitleTextRegular]}>
              {rates[theta].ask}
            </Text>
          </View>
        </View>
      ))}
    </View>
  ) : (
    <View
      style={styles.container}
    >
      <CustomHomeLoader />
    </View>
    //<PriceChartLoader />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    borderRadius: 13,
    minHeight: "35%",
    marginTop: 20,
    backgroundColor: PRIMARY_BACKGROUND_COLOR,
    paddingVertical: 20,
    paddingHorizontal: 8,
  },
  singleLine: {
    flexDirection: "row",
    paddingVertical: 5,
    backgroundColor: CARD_BACKGROUND_COLOR,
    height: "20%",
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
    maxHeight: 58,
    borderRadius: 9,
    alignItems: "center",
    paddingLeft: 40,
    marginBottom: 6,
  },
  metalColumn: {
    flex: 0.6,
    //flex: 1
  },
  verticalLine: {
    width: 1,
    height: "80%",
    backgroundColor: CARD_BORDER_COLOR,
    marginHorizontal: 10,
  },
  goldTitleText: {
    color: PRIMARY_TEXT_COLOR,
    fontSize: 14,
    fontFamily: "Nunito-Medium",
    textTransform: "uppercase",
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
    fontFamily: "OpenSans-Bold",
    fontSize: 15,
  },
  goldTitleTextRegular: {
    fontFamily: "OpenSans-Regular",
  },
});

export default PriceChart;
