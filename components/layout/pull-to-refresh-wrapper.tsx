import React, { useState, useRef } from "react";
import {
  View,
  ScrollView,
  Animated,
  StyleSheet,
  ActivityIndicator,
  PanResponder,
} from "react-native";

const PullToRefreshWrapper = ({
  children,
  onRefresh,
  refreshColor = "blue",
  loaderHeight = 100,
  pullThreshold = 50,
  refreshDuration = 2000,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const translateY = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return gestureState.dy > 10;
      },
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > pullThreshold) {
          handleRefresh();
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const handleRefresh = async () => {
    setIsRefreshing(true);

    Animated.timing(translateY, {
      toValue: loaderHeight,
      duration: 300,
      useNativeDriver: true,
    }).start();

    try {
      if (onRefresh) {
        await onRefresh(); // Call the passed refresh function
      }
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setTimeout(() => {
        setIsRefreshing(false);
        resetPosition();
      }, refreshDuration);
    }
  };

  const resetPosition = () => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <View style={[styles.loaderContainer, { height: loaderHeight }]}>
        {isRefreshing && (
          <ActivityIndicator size="large" color={refreshColor} />
        )}
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.contentContainer, { transform: [{ translateY }] }]}
      >
        <ScrollView
          contentContainerStyle={styles.scrollViewContainer}
          scrollEnabled={!isRefreshing}
        >
          {children}
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  loaderContainer: {
    position: "absolute",
    top: 0,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  contentContainer: {
    flex: 1,
  },
  scrollViewContainer: {
    flexGrow: 1,
  },
});

export default PullToRefreshWrapper;
