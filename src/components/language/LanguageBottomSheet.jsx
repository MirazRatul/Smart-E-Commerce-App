import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import ActionSheet from "react-native-actions-sheet";
import AppText from "../texts/AppText";
import AppButton from "../buttons/AppButton";
import { scale as s, vs } from "react-native-size-matters";
import RadioWithTitle from "../inputs/RadioWithTitle";
import { useTranslation } from "react-i18next";
import { SheetManager } from "react-native-actions-sheet";

const LanguageBottomSheet = () => {
  const { t, i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(i18n.language || "en");

  const handleConfirm = () => {
    i18n.changeLanguage(selectedLanguage);
    SheetManager.hide("LANG_SHEET");
  };

  return (
    <ActionSheet id="LANG_SHEET">
      <View style={styles.container}>
        <AppText style={{ marginBottom: vs(10), textAlign: "center" }}>
          {t("Change_Language")}
        </AppText>

        <RadioWithTitle
          title={t("English")}
          selected={selectedLanguage === "en"}
          onPress={() => setSelectedLanguage("en")}
        />
        <RadioWithTitle
          title={t("Arabic")}
          selected={selectedLanguage === "ar"}
          onPress={() => setSelectedLanguage("ar")}
        />
        <RadioWithTitle
          title={t("German")}
          selected={selectedLanguage === "de"}
          onPress={() => setSelectedLanguage("de")}
        />
        <RadioWithTitle
          title={t("Bangla")}
          selected={selectedLanguage === "bn"}
          onPress={() => setSelectedLanguage("bn")}
        />
        <RadioWithTitle
          title={t("Hindi")}
          selected={selectedLanguage === "hi"}
          onPress={() => setSelectedLanguage("hi")}
        />
        <RadioWithTitle
          title={t("French")}
          selected={selectedLanguage === "fr"}
          onPress={() => setSelectedLanguage("fr")}
        />
        <RadioWithTitle
          title={t("Italian")}
          selected={selectedLanguage === "it"}
          onPress={() => setSelectedLanguage("it")}
        />

        <AppButton title={t("Confirm")} onPress={handleConfirm} />
      </View>
    </ActionSheet>
  );
};

export default LanguageBottomSheet;

const styles = StyleSheet.create({
  container: {
    padding: s(15),
  },
});
