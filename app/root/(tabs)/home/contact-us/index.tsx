import {
  View,
  Text,
  Modal,
  useWindowDimensions,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LiveRate from "../../../../../components/home/logo-header";
import { ScrollView } from "react-native-gesture-handler";
import ContactItem from "../../../../../components/contact-us/contact-item";
import { BlurView } from "expo-blur";
import { WebView } from "react-native-webview";
import * as SecureStore from "expo-secure-store";
import {
  CONTACT_US_CONSTANTS,
  DARK_RED_FONT_COLOR,
  PRICE_CHART_COLOR,
} from "../../../../../constants";
import { GradientWrapper } from "@/components/layout/gradient-wrapper";
import { API_URL } from "@/config";
import { Api } from "@/api/api";
import Toast from "react-native-toast-message";
import { useFocusEffect } from "expo-router";

interface UserDetail {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  showPhone: boolean;
  showWhatsapp: boolean;
  showEmail: boolean;
  address?: {
    line1: string;
    line2: string;
    state: string;
    pin: string;
    mapLink: string;
  };
}

const ContactUs = () => {
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const { height, width } = useWindowDimensions();
  const apiService = new Api();

  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);
  const [refreshing, setRefreshing] = useState(false); // State for refresh control

  const handleLocationClick = () => {
    setLocationModalOpen(!locationModalOpen);
  };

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
      setUserDetail(data);
    } catch (error) {
      console.error("Error fetching company info:", error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true); // Start the refreshing animation
    await getUserDetail(); // Fetch the user details
    setRefreshing(false); // Stop the refreshing animation
  };

  function extractSrcFromIframe(iframeString: string): string {
    if (!iframeString || iframeString.trim() === "") {
      return "";
    }
    const srcRegex = /src=["'](.*?)["']/;
    const match = iframeString.match(srcRegex);

    return match && match[1] ? match[1] : "";
  }

  useFocusEffect(
    React.useCallback(() => {
      getUserDetail();
      return () => {
        // Cleanup if needed
      };
    }, [])
  );

  return (
    <GradientWrapper>
      <ScrollView
        contentContainerStyle={styles.scrollViewContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <LiveRate />
        <View style={styles.titleContainer}>
          <View style={styles.supportTextContainer}>
            <Text style={styles.customerSprtText}>
              {CONTACT_US_CONSTANTS.CONTACT_US_TITLE}
            </Text>
            <Text style={styles.twentyFourText}>
              {CONTACT_US_CONSTANTS.CONTACT_US_SUBTITLE}
            </Text>
          </View>
        </View>
        <View style={styles.contactUsContainer}>
          <ContactItem
            title={CONTACT_US_CONSTANTS.CALL_US_TITLE}
            subTitle={CONTACT_US_CONSTANTS.CALL_US_SUBTITLE}
            type="call"
            value={userDetail?.phone}
            isShown={userDetail?.showPhone}
          />
          <ContactItem
            title={CONTACT_US_CONSTANTS.WHATSAPP_US_TITLE}
            subTitle={CONTACT_US_CONSTANTS.WHATSAPP_US_SUBTITLE}
            type="chat"
            value={userDetail?.whatsapp}
            isShown={userDetail?.showWhatsapp}
          />
        </View>
        <View style={styles.contactUsSecondContainer}>
          <ContactItem
            title={CONTACT_US_CONSTANTS.MAIL_US_TITLE}
            subTitle={CONTACT_US_CONSTANTS.MAIL_US_SUBTITLE}
            type="mail"
            value={userDetail?.email}
            isShown={userDetail?.showEmail}
          />
          <ContactItem
            title={CONTACT_US_CONSTANTS.OUR_ADDRESS_TITLE}
            subTitle={CONTACT_US_CONSTANTS.OUR_ADDRESS_SUBTITLE}
            type="location"
            handleClick={handleLocationClick}
            value={userDetail?.email}
            isShown={userDetail?.showEmail}
          />
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={locationModalOpen}
      >
        <TouchableOpacity
          onPress={() => {
            setLocationModalOpen(false);
          }}
          style={styles.modalBackground}
        >
          <View onStartShouldSetResponder={() => true} style={styles.modalView}>
            <View style={styles.addressContainer}>
              <Text style={styles.companyNameText}>{userDetail?.name}</Text>
              <Text style={styles.addressText}>
                {userDetail?.address?.line1} {userDetail?.address?.line2}{" "}
                {userDetail?.address?.state} {userDetail?.address?.pin}
              </Text>
            </View>
            <View style={styles.webParent}>
              <WebView
                scalesPageToFit={true}
                bounces={false}
                javaScriptEnabled
                style={[styles.webViewStyle, { width: width * 0.85 - 20 }]}
                source={{
                  html: `
                <!DOCTYPE html>
                <html style="height: 100%;">
                  <head>
                    <style>
                      #baseDiv {
                        height: auto;
                        width: 100%;
                        border-radius: 13px;
                        overflow: hidden;
                      }
                      iframe {
                        border: 0;
                        border-radius: 13px;
                        overflow: hidden;
                      }
                    </style>
                  </head>
                  <body style="height:auto; width:100%; margin: 0; border-radius: 13px; overflow: hidden;">
                    <div id="baseDiv">
                      <iframe 
                        src="${extractSrcFromIframe(
                          userDetail?.address?.mapLink || ""
                        )}"
                        width="100%" 
                        height="400px" 
                        allowfullscreen="true" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                      </iframe>
                    </div>
                  </body>
                </html>
            `,
                }}
                automaticallyAdjustContentInsets={false}
              />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </GradientWrapper>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flex: 1,
    paddingHorizontal: 26,
    alignItems: "center",
    paddingBottom: 50,
    paddingTop: 89,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 90,
  },
  supportTextContainer: {
    flex: 1,
    alignItems: "center",
  },
  customerSprtText: {
    fontSize: 17,
    fontFamily: "Manrope-ExtraBold",
    color: "#FFFFFF",
  },
  twentyFourText: {
    fontSize: 15,
    fontFamily: "Manrope-Regular",
    color: "#FFFFFF",
    marginTop: 3,
  },
  contactUsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  webParent: {
    borderRadius: 13,
    overflow: "hidden",
    backgroundColor: PRICE_CHART_COLOR,
    height: 125,
  },
  contactUsSecondContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  modalView: {
    backgroundColor: PRICE_CHART_COLOR,
    width: "85%",
    height: "45%",
    justifyContent: "space-between",
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 7,
    overflow: "hidden",
    paddingHorizontal: 8,
    paddingBottom: 10,
  },
  addressContainer: {
    width: "100%",
    height: "54%",
    backgroundColor: PRICE_CHART_COLOR,
    alignItems: "center",
    paddingTop: 40,
  },
  companyNameText: {
    fontSize: 16,
    fontFamily: "Manrope-ExtraBold",
    color: DARK_RED_FONT_COLOR,
  },
  addressText: {
    fontSize: 12,
    fontFamily: "Manrope-Regular",
    color: DARK_RED_FONT_COLOR,
    textAlign: "center",
    width: "60%",
    marginTop: 30,
  },
  webViewStyle: {
    height: 300,
    backgroundColor: PRICE_CHART_COLOR,
    borderRadius: 13,
    overflow: "hidden",
  },
});

export default ContactUs;
