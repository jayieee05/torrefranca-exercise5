/**
 * App color palette — light and dark. Use these via useThemeColor / Colors[scheme].
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0F172A',
    textMuted: '#64748B',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    tint: '#0D9488',
    tintPressed: '#0F766E',
    icon: '#64748B',
    tabIconDefault: '#94A3B8',
    tabIconSelected: '#0D9488',
    inputBackground: '#FFFFFF',
    inputBorder: '#E2E8F0',
    inputBorderFocused: '#0D9488',
    placeholder: '#94A3B8',
    error: '#B91C1C',
    errorBackground: '#FEF2F2',
  },
  dark: {
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    background: '#0F172A',
    surface: '#1E293B',
    tint: '#2DD4BF',
    tintPressed: '#5EEAD4',
    icon: '#94A3B8',
    tabIconDefault: '#64748B',
    tabIconSelected: '#2DD4BF',
    inputBackground: '#1E293B',
    inputBorder: '#334155',
    inputBorderFocused: '#2DD4BF',
    placeholder: '#64748B',
    error: '#F87171',
    errorBackground: '#450A0A',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
