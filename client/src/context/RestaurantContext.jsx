import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiClient } from '../api/client';

const defaultSettings = {
  restaurantName: "Nisar Charsi Tikka",
  subtitle: "Restaurant & BBQ",
  tagline: "Traditional Pakistani BBQ & Dining Experience",
  heroHeadline: "Traditional Pakistani BBQ & Dining",
  heroDescription: "Experience authentic coal-fired tikkas, rich cast-iron karahis, and heritage Peshawari flavours. Freshly prepared to order with signature spice traditions.",
  phone: "Contact number to be confirmed",
  whatsapp: "Contact number to be confirmed",
  email: "contact.demo@nisarcharsi.demo",
  address: "Namak Mandi, Peshawar",
  city: "Peshawar, KP",
  exactLocationNote: "Exact location information to be confirmed.",
  openingHours: "Opening hours to be confirmed with the business",
  disclaimer: "Concept Demo — Not the Official Nisar Charsi Tikka Website. Demo content — restaurant information, prices, contact details and availability should be confirmed with the business.",
  logoUrl: "",
  heroImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80",
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: ""
  },
  accentColor: "#f59e0b",
  currencySymbol: "Rs.",
  isDemoMode: true
};

const RestaurantContext = createContext({
  settings: defaultSettings,
  loading: true,
  refreshSettings: async () => {},
  updateSettingsState: () => {}
});

export const RestaurantProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/settings');
      if (res.success && res.data) {
        setSettings(prev => ({ ...prev, ...res.data }));
      }
    } catch (error) {
      console.warn('Using default settings fallback:', error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettingsState = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <RestaurantContext.Provider
      value={{
        settings,
        loading,
        refreshSettings: fetchSettings,
        updateSettingsState
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => useContext(RestaurantContext);
