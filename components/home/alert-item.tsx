import { View, Text, StyleSheet, Platform, TouchableOpacity } from "react-native";
import React from "react";
import { CARD_BORDER_COLOR } from "@/constants";
import { AntDesign } from "@expo/vector-icons";
import { formatDateToCustomFormat } from "@/services/formatDate";

const valueToLabelMap = {
  ouncePriceUsd: "Gold OZ",
  gramPrice: "GRAM",
  ttbPrice: "TTB",
  nineNineFive: "995",
  tripleNinePointFive: "999.5",
};

const AlertItem = ({
  alertItem,
  onDeleteClick
}: {
  alertItem: any
  onDeleteClick: (alertId: string) => void
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.rowContainer}>
          <View style={styles.leftSection}>
            <Text style={styles.titleText} numberOfLines={2} ellipsizeMode="tail">
              {valueToLabelMap[alertItem.rateType]}
            </Text>
            <Text style={styles.smallText}>
              {formatDateToCustomFormat(alertItem.createdAt)}
            </Text>
          </View>
          <View style={styles.rightSection}>
            <Text style={styles.titleText} numberOfLines={2} ellipsizeMode="tail">
              ${alertItem.targetPrice}
            </Text>
            <TouchableOpacity onPress={() => onDeleteClick(alertItem._id)}>
              <AntDesign name="delete" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 90,
    width: '100%',
    borderRadius: 9,
    marginBottom: 10,
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: 'center', // Center vertically
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Center items vertically
    width: '100%',
  },
  leftSection: {
    flex: 0.5, // Takes up half the width
    paddingRight: 8,
  },
  rightSection: {
    flex: 0.5, // Takes up the other half
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleText: {
    fontSize: Platform.OS === 'ios' ? 14 : 13,
    fontFamily: 'OpenSans-ExtraBold',
    color: '#FFFFFF',
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  regularText: {
    fontSize: Platform.OS === 'ios' ? 14 : 12,
    fontFamily: 'Nunito-Light',
    color: '#FFFFFF',
  },
  smallText: {
    fontSize: Platform.OS === 'ios' ? 14 : 12,
    fontFamily: 'Nunito-Light',
    color: '#FFFFFF',
  },
  dividerContainer: {
    width: '100%',
    height: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
    backgroundColor: CARD_BORDER_COLOR,
    opacity: 0.5,
    borderWidth: Platform.OS === 'ios' ? 0.5 : 0.2,
    borderColor: CARD_BORDER_COLOR,
  },
});

export default AlertItem;
