import { Drawer } from "expo-router/drawer";
import CustomDrawerContent, {
  CustomDrawerContentRef,
} from "../../../components/drawer/custom-drawer";
import {
  Alert,
  Modal,
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from "react-native";
import { useState, useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import { CARD_BORDER_COLOR, PRIMARY_BACKGROUND_COLOR } from "@/constants";

export default function Layout() {
  const [modalVisible, setModalVisible] = useState(true);
  const [notification, setNotification] = useState(null);
  const drawerContentRef = useRef<CustomDrawerContentRef>(null);

  return (
    <Drawer
      drawerContent={(props) => {
        return <CustomDrawerContent {...props} ref={drawerContentRef} />;
      }}
      screenListeners={{
        state: (e) => {
          // Call getUserDetail when drawer state changes
          // Check if drawer is open
          if (e.data.state && e.data.state.index === 1) {
            console.log("Drawer is open - calling getUserDetail");
            if (drawerContentRef.current) {
              drawerContentRef.current.getUserDetail();
            }
          }
        },
      }}
      screenOptions={{
        headerShown: false,
        drawerPosition: "right",
        swipeEnabled: true,
        drawerType: "front",
      }}
    >
      <Drawer.Screen name="home" />
      <Drawer.Screen name="news" />
      <Drawer.Screen name="about-us" />
      <Drawer.Screen name="bank-details" />
      <Drawer.Screen name="notifications" />
      <Drawer.Screen name="alert-history" />
    </Drawer>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRIMARY_BACKGROUND_COLOR,
  },
  centeredView: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  modalView: {
    margin: 20,
    backgroundColor: "#000000",
    width: "85%",
    height: 166,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: CARD_BORDER_COLOR,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 999,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    right: 10,
    top: 10,
    padding: 5,
    zIndex: 1,
  },
});
