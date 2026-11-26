import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { getStyles } from "../styles/SelfCareScreen.styles";
import CareSection from "../components/CareSection";
import { careData } from "../constants/careData";
import { useAppStyle } from "../hooks/useAppStyle";
import { useTranslation } from "react-i18next";
import MeditationHelpModal from "../components/MeditationHelpModal";

export default function SelfCareScreen() {
  const { styles } = useAppStyle(getStyles);
  const { t } = useTranslation();
  const [isHelpVisible, setHelpVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <CareSection
        data={careData}
        title={t("careScreen.title")}
        subtitle={t("careScreen.subtitle")}
        onHelpPress={() => setHelpVisible(true)}
      />
      <MeditationHelpModal
        visible={isHelpVisible}
        onClose={() => setHelpVisible(false)}
      />
    </SafeAreaView>
  );
}
