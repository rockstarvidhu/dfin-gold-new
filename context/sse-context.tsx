import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
} from "react";
import { API_URL } from "../config";
import * as SecureStore from "expo-secure-store";
import { closeSSE, initializeSSE } from "../services/getRates";

// Define the context type
interface SSEContextType {
  liveRates: any; // Replace `any` with the actual type of your rates if available
}

// Create the SSE context
const SSEContext = createContext<SSEContextType>({
  liveRates: null,
});

// SSE Provider component
export const SSEProvider = ({ children }: { children: ReactNode }) => {
  const [liveRates, setLiveRates] = useState(null); // State to store live rates
  const [throttledRates, setThrottledRates] = useState(null); // Throttled state for live rates
  const [userID, setUserID] = useState<string | null>(null); // State to store user ID
  const liveRatesRef = useRef(null); // Ref to store the latest liveRates without triggering re-renders
  const timeoutRef = useRef<NodeJS.Timeout | null>(null); // Ref to store the timeout ID

  // Fetch the user ID from SecureStore (runs only once)
  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const currUserID = await SecureStore.getItemAsync("user-id");
        if (currUserID) {
          setUserID(currUserID);
        } else {
          console.warn("User ID not found in SecureStore.");
        }
      } catch (error) {
        console.error("Error fetching user ID from SecureStore:", error);
      }
    };

    fetchUserId();
  }, []); // Empty dependency array ensures this runs only once

  // Initialize SSE connection when userID is available
  useEffect(() => {
    if (!userID) return; // Wait until userID is available

    const sseUrl = `${API_URL}/rates/live-rate?userId=${userID}`;

    // Initialize SSE connection
    const initializeConnection = () => {
      initializeSSE(
        sseUrl,
        (message) => {
          try {
            const currentRate = JSON.parse(message);

            // Update liveRates state directly (raw updates)
            setLiveRates(currentRate);
            liveRatesRef.current = currentRate; // Update the ref with the latest value

            // Throttle updates to throttledRates
            if (!timeoutRef.current) {
              timeoutRef.current = setTimeout(() => {
                setThrottledRates(liveRatesRef.current); // Update throttledRates with the latest liveRates
                timeoutRef.current = null; // Reset the timeout
              }, 100); // Adjust the throttle interval as needed (e.g., 100ms)
            }
          } catch (error) {
            console.error("Error parsing SSE message:", error);
          }
        },
        (errorMessage) => {
          console.error("SSE Error:", errorMessage);
        }
      );
    };

    initializeConnection();

    // Clean up the SSE connection when the component unmounts or userID changes
    return () => {
      closeSSE();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current); // Clear the timeout on unmount
      }
    };
  }, [userID]); // Re-run only when userID changes

  // Memoize the context value to avoid unnecessary re-renders
  const contextValue = useMemo(
    () => ({ liveRates: throttledRates }),
    [throttledRates]
  );

  return (
    <SSEContext.Provider value={contextValue}>{children}</SSEContext.Provider>
  );
};

// Custom hook to use the SSE context
export const useSSE = () => {
  const context = useContext(SSEContext);
  if (!context) {
    throw new Error("useSSE must be used within an SSEProvider");
  }
  return context;
};
