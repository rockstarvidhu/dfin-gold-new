// SSEContext.js
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { API_URL } from "../config";
import * as SecureStore from "expo-secure-store";
import { closeSSE, initializeSSE } from "../services/getRates";

const SSEContext = createContext({
  liveRates: null,
});

export const SSEProvider = ({ children }: { children: ReactNode }) => {
  const [liveRates, setLiveRates] = useState(null);

  const [userID, setUserID] = useState<string | undefined>(undefined);
  useEffect(() => {
    //fetch User-ID
    async function fetchUserId() {
      try {
        let currUserID = await SecureStore.getItemAsync("user-id");

        if (currUserID !== null) {
          setUserID(currUserID);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchUserId();
  }, []);

  useEffect(() => {
    // Replace 'YOUR_SSE_ENDPOINT_URL' with the actual URL of your SSE endpoint
    const sseUrl = `${API_URL}/rates/live-rate?userId=${userID}`;

    // Initialize SSE connection
    initializeSSE(
      sseUrl,
      (message) => {
        const currentRate = JSON.parse(message);
        setLiveRates(currentRate);
      },
      (errorMessage) => {
        console.error("SSE Error:", errorMessage);
      }
    );

    // Clean up the SSE connection when your component unmounts
    return () => {
      closeSSE();
    };
  }, [userID]); // No dependencies to run only once when the component mounts

  return (
    <SSEContext.Provider value={{ liveRates }}>{children}</SSEContext.Provider>
  );
};

export const useSSE = () => {
  return useContext(SSEContext);
};
