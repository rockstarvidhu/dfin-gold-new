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
import LiveRate from "../../../../../components/home/live_rate_header";
import { ScrollView } from "react-native-gesture-handler";
import ContactItem from "../../../../../components/contact-us/contact-item";
import { BlurView } from "expo-blur";
import { WebView } from "react-native-webview";
import * as SecureStore from "expo-secure-store";
import { CONTACT_US_CONSTANTS } from "../../../../../constants";

const ContactUs = () => {
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const { height, width } = useWindowDimensions();

  // Function to handle location click
  const handleLocationClick = () => {
    // Toggle the state of locationModalOpen
    setLocationModalOpen(!locationModalOpen);
  };

  // State for user detail
  const [userDetail, setUserDetail] = useState();

  // Asynchronous function to get user detail
  const getUserDetail = async () => {
    // Get user data from secure storage
    const userDetailsString = await SecureStore.getItemAsync("user-data");

    // Parse the user data string as JSON
    const userData = JSON.parse(userDetailsString);
    // Set the user detail state
    setUserDetail(userData);
  };

  // Function to extract source from iframe string
  function extractSrcFromIframe(iframeString) {
    if (typeof iframeString !== "string" || iframeString.trim() === "") {
      // Return null or handle the case where the input is not a valid string
      return null;
    }
    // Regular expression to match the source attribute in the iframe string
    const srcRegex = /src=["'](.*?)["']/;
    // Match the iframe string against the regular expression
    const match = iframeString.match(srcRegex);

    // If a match is found and the source is not null, return the source
    if (match && match[1]) {
      return match[1];
    } else {
      // If no match is found or the source is null, return null
      return null;
    }
  }

  // Use effect hook to get user detail when the component mounts
  useEffect(() => {
    getUserDetail();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      {/* <BlurView
        tint="dark"
        intensity={100}
        style={{
          flex: 1,
        }}
      > */}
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
        {/* Contact us items */}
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
      {/* </BlurView> */}

      {/* Location modal */}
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
            <WebView
              scalesPageToFit={true}
              bounces={false}
              javaScriptEnabled
              style={[styles.webViewStyle, { width: width * 0.9 }]}
              source={{
                html: `
                <!DOCTYPE html>
                <html style="height: 100%;">
                  <head></head>
                  <body style="height:auto; width:100%; margin: 0;">
                    <div id="baseDiv" style="height:auto; width:100%"><iframe src=${extractSrcFromIframe(
                      userDetail?.address?.mapLink
                    )} width="100%" height="400px"  style="border: 0; border-radius: 10px;" allowfullscreen="true" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
                  </body>
                </html>
            `,
              }}
              automaticallyAdjustContentInsets={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    paddingTop: 82,
    backgroundColor: "#000000",
  },
  scrollViewContainer: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    paddingBottom: 50,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    marginTop: 49,
  },
  supportTextContainer: {
    flex: 1,
    alignItems: "center",
  },
  customerSprtText: {
    fontSize: 17,
    fontFamily: "OpenSans-ExtraBold",
    color: "#FFFFFF",
  },
  twentyFourText: {
    fontSize: 15,
    fontFamily: "OpenSans-Regular",
    color: "#FFFFFF",
    marginTop: 3,
  },
  contactUsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
    // ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.7)", // Semi-transparent background
  },
  modalView: {
    margin: 20,
    backgroundColor: "#272727",
    width: "85%",
    height: "38%",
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
  },
  addressContainer: {
    width: "100%",
    height: "54%",
    backgroundColor: "#000000",
    alignItems: "center",
    paddingTop: 40,
  },
  companyNameText: {
    fontSize: 12,
    fontFamily: "OpenSans-ExtraBold",
    color: "#FFFFFF",
  },
  addressText: {
    fontSize: 12,
    fontFamily: "OpenSans-SemiBold",
    color: "#FFFFFF",
    textAlign: "center",
    width: "60%",
    marginTop: 30,
  },
  webViewStyle: {
    height: 200,
    paddingTop: 40,
    alignSelf: "flex-end",
  },
});
export default ContactUs;
