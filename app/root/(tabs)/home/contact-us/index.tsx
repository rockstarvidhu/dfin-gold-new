import {
  View,
  Text,
  Modal,
  useWindowDimensions,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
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

  const handleLocationClick = () => {
    setLocationModalOpen(!locationModalOpen);
  };

  const [userDetail, setUserDetail] = useState<UserDetail | null>(null);

  const getUserDetail = async () => {
    const userDetailsString = await SecureStore.getItemAsync("user-data");
    if (userDetailsString) {
      const userData = JSON.parse(userDetailsString);
      setUserDetail(userData);
    }
  };

  function extractSrcFromIframe(iframeString: string): string {
    if (!iframeString || iframeString.trim() === "") {
      return "";
    }
    const srcRegex = /src=["'](.*?)["']/;
    const match = iframeString.match(srcRegex);

    return match && match[1] ? match[1] : "";
  }

  useEffect(() => {
    getUserDetail();
  }, []);

  return (
    <GradientWrapper>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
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
                style={[styles.webViewStyle, { width: width * 0.85 - 15 }]}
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
    paddingTop: 140,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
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
    // flex: 1,
    borderRadius: 13,
    overflow: "hidden",
    backgroundColor: PRICE_CHART_COLOR,
    height: 240,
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
    // margin: 20,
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
