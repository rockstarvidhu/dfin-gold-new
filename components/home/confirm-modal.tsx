import { CARD_BORDER_COLOR, PRICE_CHART_COLOR } from "@/constants";
import React from "react";
import { Modal, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import * as SecureStore from "expo-secure-store";
import { AntDesign, Feather, Ionicons } from "@expo/vector-icons"; // Make sure to import Ionicons

type Props = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  description: string;
};

const ConfirmModal = ({ visible, onConfirm, onCancel, description }: Props) => {
  const [primaryColor, setPrimaryColor] = React.useState<string>("");
  const [secondaryColor, setSecondaryColor] = React.useState<string>("");

  const loadDataFromStorage = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync("user-data");
      if (userDataString) {
        const userData = await JSON.parse(userDataString);
        console.log(userData);
        setPrimaryColor(userData?.color?.primary);
        setSecondaryColor(userData?.color?.secondary);
      }
    } catch (error) {
      console.error("Error loading data from AsyncStorage:", error);
    }
  };

  React.useEffect(() => {
    loadDataFromStorage();
  }, []);

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Feather
            // marginTop={-10}
            size={45}
            color="#821317"
            style={{}}
            name="info"
          />
          <View
            style={[
              styles.descriptionContainer,
              {
                marginTop: 15,
              },
            ]}
          >
            <Text style={styles.description}>{description}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#FFFFFF" }]}
              onPress={onCancel}
            >
              <Text style={[styles.buttonText, { color: "#821317" }]}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: primaryColor }]}
              onPress={onConfirm}
            >
              <Text style={[styles.buttonText, { color: secondaryColor }]}>
                Confirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContainer: {
    backgroundColor: PRICE_CHART_COLOR,
    // padding: 20,
    paddingHorizontal: 20,
    borderRadius: 20,
    width: "80%",
    alignItems: "center",
    borderWidth: 0.4,
    borderColor: CARD_BORDER_COLOR,
    height: 190,
    justifyContent: "space-between",
    paddingVertical: 23,
  },
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    //marginBottom: 0,
    //paddingHorizontal: 10,
  },
  description: {
    marginLeft: 10,
    fontSize: 14,
    textAlign: "center",
    color: "#821317",
    fontFamily: "OpenSans-SemiBold",
    flex: 1,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    // justifyContent: "space-between",
    width: "100%",
    marginTop: 18,
    gap: 10,
  },
  button: {
    width: "45%",
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0,
  },
  buttonText: {
    fontFamily: "OpenSans-Regular",
    fontSize: 14,
  },
});

export default ConfirmModal;
