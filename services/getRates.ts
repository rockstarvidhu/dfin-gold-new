import EventSource from "react-native-sse";
import { API_URL, USER_ID } from "../config";

// Define the SSE callback type
type OnMessageCallback = (data: string) => void;

// Define the SSE callback type
type OnErrorCallback = (data: string) => void;

// Custom SSE type that extends EventSource
interface SSE extends EventSource {
  addEventListener: (type: string, callback: (event: any) => void) => void;
}

// SSE functions
let es: SSE | null = null;

export const initializeSSE = (
  url: string,
  onMessageCallback: OnMessageCallback,
  onErrorCallback: OnErrorCallback
): void => {
  if (!es) {
    es = new EventSource(url) as SSE;

    es.addEventListener("open", (event) => {
      console.log("Open SSE connection.");
    });

    es.addEventListener("message", (event) => {
      onMessageCallback(event.data);
    });

    es.addEventListener("error", (event) => {
      console.log(event, "event errro");
      if (event.type === "error") {
        console.error("Connection error:", event.message);
        // Call the provided error callback
        onErrorCallback && onErrorCallback(event.message);
      } else if (event.type === "exception") {
        console.error("Error:", event.message, event.error);
        // Call the provided error callback with additional information
        onErrorCallback && onErrorCallback(event.message);
      }
    });

    es.addEventListener("close", (event) => {
      console.log("Close SSE connection.");
    });
  }
};

export const closeSSE = (): void => {
  if (es) {
    es.close();
    es = null; // Reset the EventSource instance
  }
};
