import React from "react";
import { View, Text, Modal, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  CARD_BORDER_COLOR,
  DARK_RED_FONT_COLOR,
  PRICE_CHART_COLOR,
} from "@/constants";

const RateLimitModal = ({
  visible,
  onClose,
  message,
}: {
  visible: boolean;
  onClose: () => void;
  message: string;
}) => {
  return (
    <Modal
      animationType="fade"
      visible={visible}
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalView}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color={DARK_RED_FONT_COLOR} />
          </TouchableOpacity>

          {/* Icon */}
          <Ionicons
            name="alert-circle-outline"
            size={62}
            color={DARK_RED_FONT_COLOR}
            style={{ marginBottom: 10 }}
          />

          {/* Title */}
          <Text style={styles.modalTitle}>
            You've reached the alert limit of 10.
          </Text>

          {/* Message */}
          <Text style={styles.modalMessage}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
  },
  modalView: {
    backgroundColor: PRICE_CHART_COLOR,
    width: "85%",
    height: 229,
    borderRadius: 20,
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
    elevation: 5,
  },
  closeButton: {
    position: "absolute",
    right: 10,
    top: 10,
    padding: 5,
    zIndex: 1,
  },
  modalTitle: {
    fontFamily: "Manrope-ExtraBold",
    fontSize: 14,
    color: DARK_RED_FONT_COLOR,
    textAlign: "center",
    marginBottom: 5,
  },
  modalMessage: {
    fontFamily: "Manrope-Regular",
    fontSize: 12,
    color: DARK_RED_FONT_COLOR,
    textAlign: "center",
  },
});

export default RateLimitModal;
