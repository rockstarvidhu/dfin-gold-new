import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Keyboard } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TAB_BAR_COLOR } from "../../../../constants";
import { useNavigation } from "@react-navigation/native";
import { Entypo, MaterialIcons } from "@expo/vector-icons";
import { SSEProvider } from "../../../../context/sse-context";
import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { API_URL } from "@/config";

export const MyTabBar: React.FC<any> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [updateColor, setUpdateColor] = useState(false);
  // Function to get user company info
  const getUserDetail = async () => {
    try {
      // Get user ID from secure storage
      const userId = await SecureStore.getItemAsync("user-id");

      if (!userId) {
        console.log("User ID not found in secure storage");
        return;
      }

      // Make the GET request to fetch company info
      const response = await fetch(`${API_URL}/users/company-info/${userId}`, {
        method: "GET",
        headers: {
          accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      await SecureStore.setItemAsync("user-data", JSON.stringify(data));
      setPrimaryColor(data?.color?.primary);
      setSecondaryColor(data?.color?.secondary);
      await loadDataFromStorage();
    } catch (error) {
      console.error("Error fetching company info:", error);
    }
  };

  useEffect(() => {
    getUserDetail();
  }, [updateColor]);

  useEffect(() => {
    loadDataFromStorage();

    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const loadDataFromStorage = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync("user-data");
      if (userDataString) {
        const userData = await JSON.parse(userDataString);
        setPrimaryColor(userData?.color?.primary);
        setSecondaryColor(userData?.color?.secondary);
      }
    } catch (error) {
      console.error("Error loading data from AsyncStorage:", error);
    }
  };
  const navigationUtility: any = useNavigation();
  return (
    <View
      style={[
        styles.tabBarContainer,
        isKeyboardVisible && styles.hidden,
        { paddingBottom: Math.max(insets.bottom, 0) },
      ]}
    >
      <View style={[styles.tabBarShadow]}>
        <View style={[styles.tabBarInner]}>
          {state.routes.map((route: any, index: any) => {
            const { options } = descriptors[route.key];
            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                ? options.title
                : route.name;

            const isFocused = state.index === index;

            const onPress = () => {
              setUpdateColor(!updateColor);
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                if (route.name == "menu") {
                  navigationUtility.openDrawer();
                } else {
                  navigation.navigate({ name: route.name, merge: true });
                }
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: "tabLongPress",
                target: route.key,
              });
            };

            return (
              <TouchableOpacity
                key={index}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                testID={options.tabBarTestID}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tabBarItemStyle}
              >
                {isFocused ? (
                  label == "home-index" ? (
                    <Entypo name="bar-graph" size={27} color={primaryColor} />
                  ) : label == "rate-alert" ? (
                    <MaterialIcons
                      name="notifications-active"
                      size={27}
                      color={primaryColor}
                    />
                  ) : label == "contact-us/index" ? (
                    <MaterialIcons
                      name="headset-mic"
                      size={27}
                      color={primaryColor}
                    />
                  ) : (
                    <MaterialIcons
                      name="dashboard"
                      size={27}
                      color={primaryColor}
                    />
                  )
                ) : label == "home-index" ? (
                  <Entypo name="bar-graph" size={27} color="#FFFFFF" />
                ) : label == "rate-alert" ? (
                  <MaterialIcons
                    name="notifications-active"
                    size={27}
                    color="#FFFFFF"
                  />
                ) : label == "contact-us/index" ? (
                  <MaterialIcons name="headset-mic" size={27} color="#FFFFFF" />
                ) : (
                  <MaterialIcons name="dashboard" size={27} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default function Layout() {
  return (
    <View style={styles.container}>
      <SSEProvider>
        <Tabs
          initialRouteName="home-index"
          screenOptions={{
            headerShown: false,
          }}
          tabBar={(props) => <MyTabBar {...props} />}
        >
          <Tabs.Screen name="home-index" />
          <Tabs.Screen name="rate-alert" />
          <Tabs.Screen name="contact-us/index" />
          <Tabs.Screen name="menu" />
        </Tabs>
      </SSEProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: {
    position: "absolute",
    bottom: -100,
  },
  container: {
    flex: 1,
    margin: 0,
    padding: 0,
  },
  tabBarContainer: {
    padding: 0,
    margin: 0,
    height: "auto",
  },
  tabBarShadow: {
    backgroundColor: "#771014",
  },
  tabBarInner: {
    flexDirection: "row",
    backgroundColor: TAB_BAR_COLOR,
    borderRadius: 30,
    padding: 10,
  },
  tabBarItemStyle: {
    flex: 1,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: TAB_BAR_COLOR,
    borderRadius: 20,
  },
});
