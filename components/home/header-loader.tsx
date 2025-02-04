import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';

export function RateAlertShimmer() {
  return (
    <View style={styles.mainContainer}>
      {/* LiveRate Shimmer */}
      <View style={styles.liveRateShimmer}>
        <ShimmerPlaceholder style={styles.liveRateLoader} />
      </View>

      {/* Rate Alert Title Shimmer */}
      <ShimmerPlaceholder style={styles.titleShimmer} />

      {/* Dropdown Shimmer */}
      <ShimmerPlaceholder style={styles.dropDownShimmer} />

      {/* Current Rate Shimmer */}
      <ShimmerPlaceholder style={styles.currentRateShimmer} />

      {/* Rate Input Container Shimmer */}
      <View style={styles.rateTypeContainer}>
        {/* Currency Text Shimmer */}
        <ShimmerPlaceholder style={styles.currencyShimmer} />
        {/* Input Field Shimmer */}
        <ShimmerPlaceholder style={styles.inputShimmer} />
      </View>

      {/* Set Alert Button Shimmer */}
      <ShimmerPlaceholder style={styles.buttonShimmer} />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: '#000000',
    paddingHorizontal: 10,
    paddingTop: 82,
    flex: 1,
  },
  liveRateShimmer: {
    height: 100, // Adjust based on your LiveRate component height
    width: '100%',
  },
  liveRateLoader: {
    height: '100%',
    borderRadius: 9,
  },
  titleShimmer: {
    width: '60%',
    height: 20,
    alignSelf: 'center',
    marginTop: 49,
    borderRadius: 4,
  },
  dropDownShimmer: {
    width: '100%',
    height: 63,
    marginTop: 34,
    borderRadius: 9,
  },
  currentRateShimmer: {
    width: '70%',
    height: 20,
    alignSelf: 'center',
    marginTop: 30,
    borderRadius: 4,
  },
  rateTypeContainer: {
    backgroundColor: '#222', // CARD_BACKGROUND_COLOR
    borderWidth: 0.4,
    borderColor: '#D6D6D6', // CARD_BORDER_COLOR
    marginTop: 31,
    height: 58,
    borderRadius: 9,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  currencyShimmer: {
    width: 40,
    height: 16,
    borderRadius: 4,
  },
  inputShimmer: {
    width: '65%',
    height: 16,
    borderRadius: 4,
  },
  buttonShimmer: {
    width: '100%',
  }
})
