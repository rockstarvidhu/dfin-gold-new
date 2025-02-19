import React from "react";
import { View, StyleSheet } from "react-native";
import { CustomRectangleLoader } from "./custom-loader";
import {
  YELLOW_COLOR,
  PRICE_CHART_COLOR,
  YELLOW_BORDER_COLOR,
} from "../../constants";

const PriceChartLoader = () => {
  // Helper to create a row with loaders
  const LoaderRow = ({ isHeader = false }) => (
    <View
      style={[
        styles.singleLine,
        isHeader ? styles.singleLineFirst : null,
        {
          // backgroundColor: "red",
        },

        // { paddingHorizontal: 40 },
      ]}
    >
      <View style={styles.metalColumn}>
        <CustomRectangleLoader
          style={{ width: 60, height: 22, marginLeft: 10 }}
        />
      </View>
      <View style={styles.verticalLine} />
      <View style={styles.bidContainer}>
        <CustomRectangleLoader style={{ width: 86, height: 22 }} />
      </View>
      <View style={styles.verticalLine} />
      <View style={styles.askContainer}>
        <CustomRectangleLoader style={{ width: 86, height: 22 }} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LoaderRow isHeader={true} />
      {[1, 2, 3, 4].map((index) => (
        <LoaderRow key={index} />
      ))}
    </View>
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
  metalColumn: {
    flex: 0.6,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  verticalLine: {
    width: 1,
    height: "80%",
    backgroundColor: YELLOW_BORDER_COLOR,
    marginHorizontal: 10,
  },
  bidContainer: {
    flex: 1,
    alignItems: "center",
  },
  askContainer: {
    flex: 1,
    alignItems: "center",
  },
});

export default PriceChartLoader;
