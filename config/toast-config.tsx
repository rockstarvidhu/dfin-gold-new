import { Text, View } from "react-native";
import { BaseToast, ErrorToast } from "react-native-toast-message";

/*
  1. Create the config
*/
export const toastConfig = {
  /*
    Overwrite 'success' type,
    by modifying the existing `BaseToast` component
  */
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "#00A300", marginTop: 10 }}
      contentContainerStyle={{
        paddingHorizontal: 15,
        backgroundColor: "#272727",
        // marginTop: 5,
      }}
      text1Style={{
        fontSize: 15,
        fontWeight: "400",
        color: "#FFFFFF",
        fontFamily: "OpenSans-SemiBold",
      }}
      text2Style={{
        fontSize: 11,
        fontWeight: "400",
        color: "#FFFFFF",
        fontFamily: "OpenSans-SemiBold",
      }}
    />
  ),
  /*
    Overwrite 'error' type,
    by modifying the existing `ErrorToast` component
  */
  error: (props) => (
    <ErrorToast
      {...props}
      style={{ marginTop: 10, borderLeftColor: "#D10000" }}
      contentContainerStyle={{
        paddingHorizontal: 15,
        backgroundColor: "#272727",
        fontFamily: "OpenSans-SemiBold",
      }}
      text1Style={{
        fontSize: 15,
        fontWeight: "400",
        color: "#FFFFFF",
      }}
      text2Style={{
        fontSize: 11,
        fontWeight: "400",
        color: "#FFFFFF",
        fontFamily: "OpenSans-SemiBold",
      }}
    />
  ),
  /*
    Or create a completely new type - `tomatoToast`,
    building the layout from scratch.

    I can consume any custom `props` I want.
    They will be passed when calling the `show` method (see below)
  */
  tomatoToast: ({ text1, props }) => (
    <View style={{ height: 60, width: "100%", backgroundColor: "tomato" }}>
      <Text>{text1}</Text>
      <Text>{props.uuid}</Text>
    </View>
  ),
};
