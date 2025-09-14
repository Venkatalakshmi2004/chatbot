import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Settings {
  theme: 'light' | 'dark' | 'auto';
  fontSize: 'small' | 'medium' | 'large';
  language: 'en' | 'es' | 'fr' | 'de';
  notifications: {
    email: boolean;
    push: boolean;
    sound: boolean;
  };
  chat: {
    autoSave: boolean;
    showTimestamps: boolean;
    messageLimit: number;
    aiResponseDelay: number;
  };
  privacy: {
    saveHistory: boolean;
    analytics: boolean;
    crashReports: boolean;
  };
}

interface SettingsContextType {
  settings: Settings;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  updateNestedSetting: <K extends keyof Settings, N extends keyof Settings[K]>(
    key: K,
    nestedKey: N,
    value: Settings[K][N]
  ) => void;
  resetSettings: () => void;
  exportSettings: () => void;
  importSettings: (settings: Settings) => void;
}

const defaultSettings: Settings = {
  theme: 'auto',
  fontSize: 'medium',
  language: 'en',
  notifications: {
    email: true,
    push: true,
    sound: true,
  },
  chat: {
    autoSave: true,
    showTimestamps: true,
    messageLimit: 1000,
    aiResponseDelay: 1000,
  },
  privacy: {
    saveHistory: true,
    analytics: true,
    crashReports: true,
  },
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsedSettings });
      } catch (error) {
        console.error('Failed to parse saved settings:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Save settings to localStorage whenever they change
    localStorage.setItem('appSettings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateNestedSetting = <K extends keyof Settings>(
    key: K,
    nestedKey: keyof Settings[K],
    value: any
  ) => {
    setSettings(prev => ({
      ...prev,
      [key]: {
        ...(prev[key] as any),
        [nestedKey]: value,
      },
    }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'chatbot-settings.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const importSettings = (newSettings: Settings) => {
    setSettings({ ...defaultSettings, ...newSettings });
  };

  const value: SettingsContextType = {
    settings,
    updateSetting,
    updateNestedSetting,
    resetSettings,
    exportSettings,
    importSettings,
  };

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};
