import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import en from "./en.json";
import ar from "./ar.json";
import de from "./de.json";
import bn from "./bn.json";
import hi from "./hi.json";
import fr from "./fr.json";
import it from "./it.json";

const LANGUAGE_KEY = "@app_language";

const LANGUAGES = {
  en: {
    translation: en,
  },
  ar: {
    translation: ar,
  },
  de: {
    translation: de,
  },
  bn: {
    translation: bn,
  },
  hi: {
    translation: hi,
  },
  fr: {
    translation: fr,
  },
  it: {
    translation: it,
  },
};

// Initialize i18n
const initializeI18n = async () => {
  try {
    // Get saved language from AsyncStorage
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
    
    await i18n.use(initReactI18next).init({
      resources: LANGUAGES,
      lng: savedLanguage || "en", // Use saved language or default to English
      fallbackLng: "en",
      defaultNS: "translation",
      ns: ["translation"],
      react: {
        useSuspense: false,
      },
      interpolation: {
        escapeValue: false,
      },
    });
  } catch (error) {
    console.error("Error initializing i18n:", error);
  }
};

// Initialize on app load
initializeI18n();

// Save language to AsyncStorage whenever it changes
i18n.on("languageChanged", async (lng) => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, lng);
  } catch (error) {
    console.error("Error saving language:", error);
  }
});

export default i18n;
