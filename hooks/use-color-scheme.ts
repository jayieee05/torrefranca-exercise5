import { useEffect, useState } from 'react';
import { Platform, useColorScheme as useRNColorScheme } from 'react-native';

import { useThemeOptional } from '@/contexts/theme-context';

/**
 * Active color scheme for styling. Uses ThemeProvider when present (Light/Dark/System).
 * On web without ThemeProvider, defers to system scheme after hydration to avoid SSR mismatch.
 */
export function useColorScheme(): 'light' | 'dark' | null {
  const themeContext = useThemeOptional();
  const systemScheme = useRNColorScheme();
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== 'web');

  useEffect(() => {
    if (Platform.OS === 'web') {
      setHasHydrated(true);
    }
  }, []);

  if (themeContext) {
    return themeContext.colorScheme;
  }

  if (Platform.OS === 'web' && !hasHydrated) {
    return 'light';
  }

  return systemScheme;
}
