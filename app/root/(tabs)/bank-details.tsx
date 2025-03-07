import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  ImageBackground,
  ScrollView,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import BankItem from "../../../components/bank-details/bank-item";
import * as SecureStore from "expo-secure-store";
import { BANK_DETAIL_CONSTANTS, RED_BG } from "../../../constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "expo-router";
import { API_URL } from "@/config";

const BankDetails = () => {
  const { width, height } = useWindowDimensions();

  // Hook to navigate between screens
  const navigation = useNavigation();

  // State variable for showing bank address
  const [showBankAddress, setShowBankAddress] = useState(false);

  // State variable for bank address
  const [bankAddress, setBankAddress] = useState();

  // State variable for refresh control
  const [refreshing, setRefreshing] = useState(false);

  // Function to get user company info
  const getUserDetail = async () => {
    try {
      // Get user ID from secure storage
      const userId = await SecureStore.getItemAsync("user-id");

      if (!userId) {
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
      // Set the state variables with the fetched data
      setShowBankAddress(data?.showBankAddress);
      setBankAddress(data?.bankAddress);
    } catch (error) {
      console.error("Error fetching company info:", error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      getUserDetail();
      return () => {
        // Cleanup if needed
      };
    }, [])
  );

  // Function to handle refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await getUserDetail();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.viewRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back-outline" size={24} color="white" />
          </TouchableOpacity>
          <View style={styles.viewCenter}>
            <Text style={styles.textTitle}>{BANK_DETAIL_CONSTANTS.TITLE}</Text>
          </View>
        </View>

        <View style={styles.bankInfoWrapper}>
          <ImageBackground
            source={require("../../../assets/bank-spiral.png")} // Replace with your image path
            style={styles.backgroundInfoImage}
            resizeMode="cover"
          >
            {showBankAddress ? (
              <View style={styles.viewBankDetails}>
                <BankItem
                  fieldName={"Bank Name"}
                  value={bankAddress?.bankName}
                />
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
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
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
          </ImageBackground>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: RED_BG,
    paddingHorizontal: 25,
  },
  bankInfoWrapper: {
    backgroundColor: "#F7A83D",
    width: "100%",
    height: 260,
    borderRadius: 13,
    marginTop: 30,
  },
  backgroundInfoImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  scrollView: {
    // paddingHorizontal: 25,
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 50,
  },
  viewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
  },
  viewCenter: {
    flex: 1,
    alignItems: "center",
  },
  textTitle: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  viewBankDetails: {
    flex: 1,
    width: "100%",
    justifyContent: "space-evenly",
    marginTop: 30,
    marginBottom: 20,
    marginLeft: 30,
  },
  textNoDetails: {
    fontSize: 16,
    color: "#FFFFFF",
    fontFamily: "Manrope-Regular",
    marginTop: 5,
  },
});

export default BankDetails;
