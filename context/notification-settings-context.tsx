import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

interface NotificationSettings {
  vibrationEnabled: boolean;
  repeatEnabled: boolean;
}

interface NotificationSettingsContextType {
  settings: NotificationSettings;
  updateSettings: (newSettings: Partial<NotificationSettings>) => Promise<void>;
}

const NotificationSettingsContext = createContext<
  NotificationSettingsContextType | undefined
>(undefined);

export const NotificationSettingsProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [settings, setSettings] = useState<NotificationSettings>({
    vibrationEnabled: true,
    repeatEnabled: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await SecureStore.getItemAsync(
        "notification-settings"
      );
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error("Error loading notification settings:", error);
    }
  };

  const updateSettings = async (newSettings: Partial<NotificationSettings>) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      await SecureStore.setItemAsync(
        "notification-settings",
        JSON.stringify(updatedSettings)
      );
      setSettings(updatedSettings);
    } catch (error) {
      console.error("Error saving notification settings:", error);
    }
  };

  return (
    <NotificationSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </NotificationSettingsContext.Provider>
  );
};

export const useNotificationSettings = () => {
  const context = useContext(NotificationSettingsContext);
  if (context === undefined) {
    throw new Error(
      "useNotificationSettings must be used within a NotificationSettingsProvider"
    );
  }
  return context;
};
