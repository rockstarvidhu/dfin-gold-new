import React, { useRef, useState } from "react";
import {
  View,
  Animated,
  StyleSheet,
  ActivityIndicator,
  PanResponder,
} from "react-native";

const PullToRefreshWrapper = ({
  onRefresh,
  children,
}: {
  onRefresh: () => void;
  children: React.ReactNode;
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const translateY = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => gestureState.dy > 10, // Detect downward swipe
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
          translateY.setValue(gestureState.dy);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > 50) {
          triggerRefresh();
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const triggerRefresh = () => {
    setIsRefreshing(true);
    Animated.timing(translateY, {
      toValue: 100,
      duration: 300,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      setIsRefreshing(false);
      onRefresh();
      resetPosition();
    }, 2000); // Simulate data fetch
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
      {/* Loader at the top */}
      <View style={styles.loaderContainer}>
        {isRefreshing && <ActivityIndicator size="large" color="blue" />}
      </View>

      {/* Wrapping the content */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.content, { transform: [{ translateY }] }]}
      >
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  content: {
    flex: 1,
  },
});

export default PullToRefreshWrapper;

// import React, { useState, useRef } from "react";
// import {
//   View,
//   ScrollView,
//   Animated,
//   StyleSheet,
//   ActivityIndicator,
//   PanResponder,
// } from "react-native";

// const PullToRefreshScreen = () => {
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const translateY = useRef(new Animated.Value(0)).current;

//   // Detect pull-down gesture
//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, gestureState) => {
//         return gestureState.dy > 10; // Start responding if dragging down
//       },
//       onPanResponderMove: (_, gestureState) => {
//         if (gestureState.dy > 0) {
//           translateY.setValue(gestureState.dy); // Move screen down
//         }
//       },
//       onPanResponderRelease: (_, gestureState) => {
//         if (gestureState.dy > 50) {
//           onRefresh(); // Trigger refresh
//         } else {
//           resetPosition(); // Reset if not enough drag
//         }
//       },
//     })
//   ).current;

//   const onRefresh = () => {
//     setIsRefreshing(true);

//     Animated.timing(translateY, {
//       toValue: 100, // Move page down
//       duration: 300,
//       useNativeDriver: true,
//     }).start();

//     setTimeout(() => {
//       setIsRefreshing(false);
//       resetPosition(); // Reset back to normal
//     }, 2000); // Simulated API call
//   };

//   const resetPosition = () => {
//     Animated.timing(translateY, {
//       toValue: 0,
//       duration: 300,
//       useNativeDriver: true,
//     }).start();
//   };

//   return (
//     <View style={styles.container}>
//       {/* Custom Loader (Hidden until pulled down) */}
//       <View style={styles.loaderContainer}>
//         {isRefreshing && <ActivityIndicator size="large" color="blue" />}
//       </View>

//       {/* Scrollable Content with Gesture Handling */}
//       <Animated.View
//         {...panResponder.panHandlers} // Enable custom pull-down detection
//         style={{ flex: 1, transform: [{ translateY }] }}
//       >
//         <ScrollView contentContainerStyle={styles.scrollViewContainer}>
//           {/* Dummy content */}
//           <View style={styles.fakeContent}>
//             <View style={styles.card} />
//             <View style={styles.card} />
//             <View style={styles.card} />
//             <View style={styles.card} />
//           </View>
//         </ScrollView>
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8f9fa",
//   },
//   loaderContainer: {
//     position: "absolute",
//     top: 40,
//     width: "100%",
//     height: 100,
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 2,
//     // backgroundColor: "red",
//   },
//   scrollViewContainer: {
//     paddingTop: 50, // Space for animation effect
//   },
//   fakeContent: {
//     paddingHorizontal: 20,
//   },
//   card: {
//     height: 150,
//     backgroundColor: "#e0e0e0",
//     borderRadius: 10,
//     marginBottom: 20,
//   },
// });

// export default PullToRefreshScreen;
