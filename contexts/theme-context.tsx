import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedColorScheme = 'light' | 'dark';

type ThemeContextValue = {
  /** User preference: light, dark, or follow system */
  theme: ThemePreference;
  /** Resolved scheme used for styling (either theme or system) */
  colorScheme: ResolvedColorScheme;
  setTheme: (theme: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScheme(preference: ThemePreference, system: ResolvedColorScheme | null): ResolvedColorScheme {
  if (preference === 'system') return system ?? 'light';
  return preference;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useRNColorScheme();
  const [theme, setThemeState] = useState<ThemePreference>('system');

  const colorScheme = useMemo(
    () => resolveScheme(theme, systemScheme),
    [theme, systemScheme]
  );

  const setTheme = useCallback((next: ThemePreference) => {
    setThemeState(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, colorScheme, setTheme }),
    [theme, colorScheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

/** Use when optional: returns null if outside ThemeProvider. */
export function useThemeOptional(): ThemeContextValue | null {
  return useContext(ThemeContext);
}
