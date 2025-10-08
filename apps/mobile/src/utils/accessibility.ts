import { AccessibilityRole, AccessibilityState } from "react-native";

/**
 * Accessibility helper functions for React Native
 */

export interface AccessibilityProps {
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  accessibilityValue?: {
    min?: number;
    max?: number;
    now?: number;
    text?: string;
  };
}

/**
 * Creates accessibility props for a button
 */
export const createButtonA11yProps = (
  label: string,
  hint?: string,
  disabled?: boolean
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "button",
  accessibilityState: { disabled: disabled || false },
});

/**
 * Creates accessibility props for a text input
 */
export const createInputA11yProps = (
  label: string,
  hint?: string,
  error?: boolean
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "text",
  accessibilityState: { disabled: false },
});

/**
 * Creates accessibility props for a header/heading
 */
export const createHeaderA11yProps = (
  label: string,
  level: 1 | 2 | 3 | 4 | 5 | 6 = 1
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityRole: "header",
});

/**
 * Creates accessibility props for an image
 */
export const createImageA11yProps = (
  label: string,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "image",
});

/**
 * Creates accessibility props for a link
 */
export const createLinkA11yProps = (
  label: string,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "link",
});

/**
 * Creates accessibility props for a checkbox
 */
export const createCheckboxA11yProps = (
  label: string,
  checked: boolean,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "checkbox",
  accessibilityState: { checked },
});

/**
 * Creates accessibility props for a radio button
 */
export const createRadioA11yProps = (
  label: string,
  selected: boolean,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "radio",
  accessibilityState: { selected },
});

/**
 * Creates accessibility props for a switch/toggle
 */
export const createSwitchA11yProps = (
  label: string,
  checked: boolean,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "switch",
  accessibilityState: { checked },
});

/**
 * Creates accessibility props for a progress bar
 */
export const createProgressA11yProps = (
  label: string,
  value: number,
  min: number = 0,
  max: number = 100
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityRole: "progressbar",
  accessibilityValue: { min, max, now: value },
});

/**
 * Creates accessibility props for a tab
 */
export const createTabA11yProps = (
  label: string,
  selected: boolean,
  hint?: string
): AccessibilityProps => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: "tab",
  accessibilityState: { selected },
});

/**
 * Announces a message to screen readers
 * Note: This is a placeholder - actual implementation would use AccessibilityInfo.announceForAccessibility
 */
export const announceForAccessibility = (message: string): void => {
  // Import AccessibilityInfo from react-native and use:
  // AccessibilityInfo.announceForAccessibility(message);
  console.log(`[A11y Announcement]: ${message}`);
};

/**
 * Checks if screen reader is enabled
 * Note: This is a placeholder - actual implementation would use AccessibilityInfo.isScreenReaderEnabled
 */
export const isScreenReaderEnabled = async (): Promise<boolean> => {
  // Import AccessibilityInfo from react-native and use:
  // return await AccessibilityInfo.isScreenReaderEnabled();
  return false;
};

/**
 * Common accessibility hints
 */
export const A11Y_HINTS = {
  TAP_TO_OPEN: "Açmak için dokunun",
  TAP_TO_CLOSE: "Kapatmak için dokunun",
  TAP_TO_SELECT: "Seçmek için dokunun",
  TAP_TO_EDIT: "Düzenlemek için dokunun",
  TAP_TO_DELETE: "Silmek için dokunun",
  TAP_TO_SUBMIT: "Göndermek için dokunun",
  TAP_TO_NAVIGATE: "Gitmek için dokunun",
  DOUBLE_TAP_TO_ACTIVATE: "Etkinleştirmek için iki kez dokunun",
  SWIPE_LEFT_TO_DELETE: "Silmek için sola kaydırın",
  SWIPE_RIGHT_TO_ARCHIVE: "Arşivlemek için sağa kaydırın",
};

/**
 * Common accessibility labels
 */
export const A11Y_LABELS = {
  CLOSE: "Kapat",
  BACK: "Geri",
  NEXT: "İleri",
  SUBMIT: "Gönder",
  CANCEL: "İptal",
  SAVE: "Kaydet",
  DELETE: "Sil",
  EDIT: "Düzenle",
  SEARCH: "Ara",
  FILTER: "Filtrele",
  SORT: "Sırala",
  MENU: "Menü",
  MORE: "Daha fazla",
  LOADING: "Yükleniyor",
  ERROR: "Hata",
  SUCCESS: "Başarılı",
};

export default {
  createButtonA11yProps,
  createInputA11yProps,
  createHeaderA11yProps,
  createImageA11yProps,
  createLinkA11yProps,
  createCheckboxA11yProps,
  createRadioA11yProps,
  createSwitchA11yProps,
  createProgressA11yProps,
  createTabA11yProps,
  announceForAccessibility,
  isScreenReaderEnabled,
  A11Y_HINTS,
  A11Y_LABELS,
};
