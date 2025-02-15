import { Tabs } from "expo-router";
import { View, TouchableOpacity, StyleSheet, Keyboard } from "react-native";
import {
  BOX_BACKGROUND_COLOR,
  PRIMARY_BACKGROUND_COLOR,
  TAB_BAR_COLOR,
} from "../../../../constants";
import { useNavigation } from "@react-navigation/native";
import { Entypo, MaterialIcons } from "@expo/vector-icons";
import { SSEProvider } from "../../../../context/sse-context";
import { useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { set } from "date-fns";

export const MyTabBar: React.FC<any> = ({ state, descriptors, navigation }) => {
  const [primaryColor, setPrimaryColor] = useState<string>("");
  const [secondaryColor, setSecondaryColor] = useState<string>("");
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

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
    <View style={[styles.tabBarContainer, isKeyboardVisible && styles.hidden]}>
      <View style={styles.tabBarShadow}>
        <View style={styles.tabBarInner}>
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
    // backgroundColor: PRIMARY_BACKGROUND_COLOR,
    backgroundColor: "#771014",
  },
  tabBarContainer: {
    margin: 0,
    // flex: 1,
    // paddingHorizontal: 15,
    // paddingBottom: 15,
    // paddingTop: 10,
    backgroundColor: "#771014",
    // backgroundColor: "green",
    padding: 0,
    marginTop: 10,

    // borderRadius: 40,
  },
  tabBarShadow: {
    // backgroundColor: "#272727",
    marginTop: 20,
    backgroundColor: "#771014",
    // shadowColor: "#000",
    // shadowOffset: {
    //   width: 0,
    //   height: 4,
    // },
    // shadowOpacity: 0.3,
    // shadowRadius: 4.65,
    // elevation: 8,
  },
  tabBarInner: {
    flexDirection: "row",
    backgroundColor: TAB_BAR_COLOR,
    borderRadius: 30,
    padding: 10,
    // marginTop: 7,
    // borderWidth: 0.4,
    // borderColor: "rgba(255, 255, 255, 0.1)",
  },
  tabBarItemStyle: {
    flex: 1,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: TAB_BAR_COLOR,
    borderRadius: 20,
    // marginHorizontal: 4,
  },
});
