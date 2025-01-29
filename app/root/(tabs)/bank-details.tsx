import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";
import BankItem from "../../../components/bank-details/bank-item";
import * as SecureStore from "expo-secure-store";
import { BANK_DETAIL_CONSTANTS } from "../../../constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";

const BankDetails = () => {
  const { width, height } = useWindowDimensions();

  // Hook to navigate between screens
  const navigation = useNavigation();

  // State variable for showing bank address
  const [showBankAdrress, setShowBankAddres] = useState(false);

  // State variable for bank address
  const [bankAddress, setBankAddress] = useState();

  // Asynchronous function to get bank details
  const getBankDetail = async () => {
    // Get user data from secure storage
    const userDetailsString = await SecureStore.getItemAsync("user-data");

    // Parse the user data string into an object
    const userData = JSON.parse(userDetailsString);

    // Set the state variables with the fetched data
    setShowBankAddres(userData?.showBankAddress);
    setBankAddress(userData?.bankAddress);
  };

  // Use effect hook to get bank details when the component mounts
  useEffect(() => {
    getBankDetail();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.viewRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.viewCenter}>
          <Text style={styles.textTitle}>{BANK_DETAIL_CONSTANTS.TITLE}</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.scrollView}>
        {showBankAdrress ? (
          <View style={styles.viewBankDetails}>
            <BankItem fieldName={"Bank Name"} value={bankAddress?.bankName} />
            <BankItem
              fieldName={"A/C Number"}
              value={bankAddress?.accountNo}
              isHidden={true}
            />
            <BankItem
              fieldName={"IBAN"}
              value={bankAddress?.IBAN}
              isHidden={true}
            />
            <BankItem fieldName={"Branch"} value={bankAddress?.branch} />
            <BankItem fieldName={"City"} value={bankAddress?.city} />
            <BankItem fieldName={"Country"} value={bankAddress?.country} />
          </View>
        ) : (
          <View
            style={[styles.viewBankDetailsEmpty, { marginTop: height * 0.3 }]}
          >
            <MaterialCommunityIcons
              name="text-box-remove-outline"
              size={48}
              color="#FFFFFF"
            />

            <Text style={styles.textNoDetails}>
              {BANK_DETAIL_CONSTANTS.EMPTY_TITLE}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: "#000000",
  },
  scrollView: {
    // flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 50,
  },
  viewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
    paddingHorizontal: 20,
  },
  viewCenter: {
    flex: 1,
    alignItems: "center",
  },
  textTitle: {
    fontSize: 16,
    fontFamily: "OpenSans-ExtraBold",
    color: "#FFFFFF",
  },
  viewBankDetails: {
    width: "100%",
    marginTop: 20,
  },
  viewBankDetailsEmpty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: "20%",
  },
  viewNoDetails: {
    flex: 1,
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },
  textNoDetails: {
    fontSize: 16,
    color: "#FFFFFF",
    fontFamily: "OpenSans-Regular",
    marginTop: 5,
  },
});

export default BankDetails;
