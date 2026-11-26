import { StyleSheet } from "react-native";
import { typography } from "./typography";
import { AppThemeColors } from "../types/themeType";
import { scale } from "../utils/responsive";

export const getStyles = (colors: AppThemeColors) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: scale(24),
      backgroundColor: "rgba(82, 110, 99, 0.22)",
    },
    modalView: {
      width: "100%",
      maxWidth: scale(340),
      alignItems: "center",
      borderRadius: scale(20),
      padding: scale(22),
      backgroundColor: colors.backgroundColorPrimary,
      borderWidth: 0.5,
      borderColor: colors.borderPrimary,
    },
    iconCircle: {
      width: scale(48),
      height: scale(48),
      borderRadius: scale(24),
      alignItems: "center",
      justifyContent: "center",
      marginBottom: scale(12),
      backgroundColor: colors.surfacePrimary,
    },
    title: {
      color: colors.textPrimary,
      ...typography.medium,
      fontSize: scale(19),
      textAlign: "center",
      marginBottom: scale(12),
    },
    instructions: {
      alignSelf: "stretch",
      marginBottom: scale(18),
    },
    instructionItem: {
      color: colors.textPrimary,
      ...typography.regular,
      fontSize: scale(15),
      lineHeight: scale(22),
      paddingVertical: scale(9),
      borderBottomWidth: 0.5,
      borderBottomColor: colors.borderPrimary,
    },
    instructionItemLast: {
      borderBottomWidth: 0,
    },
    button: {
      minWidth: scale(150),
      height: scale(42),
      borderRadius: scale(13),
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: scale(18),
      backgroundColor: colors.btnPrimary,
    },
    buttonPressed: {
      backgroundColor: colors.btnActive,
    },
    buttonText: {
      color: colors.white,
      ...typography.regular,
      fontSize: scale(15),
    },
  });
