import React from "react";
import { View } from "react-native";
import * as SecureStore from "expo-secure-store";
import { useState, useEffect } from "react";
import { Redirect } from "expo-router";

//"projectId": "c122d390-ec9d-477b-b854-4375dc4686fb"
const AppLayout: React.FC = () => {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUserIdAndStore();
  }, []);

  const checkUserIdAndStore = async () => {
    setLoading(true);
    try {
      const userId = await SecureStore.getItemAsync("user-id");
      if (userId) {
        setUserId(userId);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  //{userId ? <Redirect href={"/root"} /> : <Login />}
  //
  //
  //
  if (loading) {
    return <View></View>;
  }
  if (userId) {
    return <Redirect href={"root"} />;
  }

  return <Redirect href={"/login"} />;
};

export default AppLayout;
