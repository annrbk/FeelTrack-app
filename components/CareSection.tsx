import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { getStyles } from "../styles/SelfCareScreen.styles";
import ImageCard from "./ImageCard";
import type { CareSectionItem } from "../types/careSection";
import { useAppStyle } from "../hooks/useAppStyle";
import { useTranslation } from "react-i18next";

export default function CareSection({
  data,
  title,
  subtitle,
  onHelpPress,
}: CareSectionItem) {
  const { styles, colors } = useAppStyle(getStyles);
  const { t } = useTranslation();

  return (
    <View style={styles.section}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{t(title)}</Text>
        <Pressable
          style={({ pressed }) => [
            styles.helpButton,
            pressed && styles.helpButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={t("careScreen.helpButton")}
          onPress={onHelpPress}
        >
          <Ionicons name="help-outline" size={20} color={colors.textPrimary} />
        </Pressable>
      </View>
      <Text style={styles.subtitle}>{t(subtitle)}</Text>
      <View style={styles.grid}>
        {data.map((item) => (
          <ImageCard
            key={item.id}
            id={item.id}
            color={item.color}
            title={t(`careScreen.itemTitles.${item.title}`)}
            session={`${item.session} ${t("careScreen.session")}`}
          />
        ))}
      </View>
    </View>
  );
}
