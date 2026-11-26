import { Modal, Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTranslation } from "react-i18next";
import { useAppStyle } from "../hooks/useAppStyle";
import { getStyles } from "../styles/MeditationHelpModal.styles";
import type { MeditationHelpModalProps } from "../types/meditationHelpModalType";

export default function MeditationHelpModal({
  visible,
  onClose,
}: MeditationHelpModalProps) {
  const { styles, colors } = useAppStyle(getStyles);
  const { t } = useTranslation();
  const instructions = t("careScreen.helpInstructions").split("\n");

  return (
    <Modal
      animationType="fade"
      transparent
      statusBarTranslucent
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={styles.modalView}
          onPress={(event) => event.stopPropagation()}
        >
          <View style={styles.iconCircle}>
            <Ionicons name="leaf-outline" size={24} color={colors.btnPrimary} />
          </View>
          <Text style={styles.title}>{t("careScreen.helpTitle")}</Text>
          <View style={styles.instructions}>
            {instructions.map((instruction, index) => (
              <Text
                key={instruction}
                style={[
                  styles.instructionItem,
                  index === instructions.length - 1 && styles.instructionItemLast,
                ]}
              >
                {instruction}
              </Text>
            ))}
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>
              {t("careScreen.helpButtonText")}
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
