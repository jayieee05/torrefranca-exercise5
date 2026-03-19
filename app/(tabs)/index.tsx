import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useWindowDimensions } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/contexts/auth-context';
import { useTheme } from '@/contexts/theme-context';
import { useThemeColor } from '@/hooks/use-theme-color';

const BREAKPOINT = 380;

function getInitial(name: string | undefined): string {
  if (!name || !name.trim()) return '';
  return name.trim().charAt(0).toUpperCase();
}

type ThemeOption = 'light' | 'dark';

const THEME_OPTIONS: { value: ThemeOption; label: string; icon: 'sun.max.fill' | 'moon.fill' }[] = [
  { value: 'light', label: 'Light', icon: 'sun.max.fill' },
  { value: 'dark', label: 'Dark', icon: 'moon.fill' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { theme, setTheme, colorScheme } = useTheme();
  const isNarrow = width < BREAKPOINT;
  const backgroundColor = useThemeColor({}, 'background');
  const surfaceColor = useThemeColor({}, 'surface');
  const textColor = useThemeColor({}, 'text');
  const textMuted = useThemeColor({}, 'textMuted');
  const tintColor = useThemeColor({}, 'tint');
  const resolvedTheme: ThemeOption = theme === 'system' ? colorScheme : theme;

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  const displayName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const initial =
    getInitial(user?.firstName) || getInitial(user?.lastName) || getInitial(user?.email?.split('@')[0]) || '?';

  const horizontalPadding = isNarrow ? 16 : 24;
  const cardPadding = isNarrow ? 20 : 24;
  const bottomPadding = Math.max(24, insets.bottom);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          paddingTop: insets.top,
          paddingBottom: bottomPadding,
          paddingHorizontal: horizontalPadding,
        },
      ]}>
      <View style={[styles.wrapper, { paddingHorizontal: 0 }]}>
        <Text style={[styles.title, { color: textColor }]}>Home</Text>

        <View style={[styles.themeSection, { marginBottom: 20 }]}>
          <Text style={[styles.themeSectionLabel, { color: textMuted }]}>Appearance</Text>
          <View style={[styles.themeToggleTrack, { backgroundColor: surfaceColor }]}>
            {THEME_OPTIONS.map((opt) => {
              const isSelected = resolvedTheme === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setTheme(opt.value)}
                  style={({ pressed }) => [
                    styles.themeToggleSegment,
                    isSelected && { backgroundColor: tintColor },
                    pressed && styles.themeToggleSegmentPressed,
                  ]}>
                  <IconSymbol
                    name={opt.icon}
                    size={20}
                    color={isSelected ? '#FFFFFF' : textMuted}
                  />
                  <Text
                    style={[
                      styles.themeToggleLabel,
                      { color: isSelected ? '#FFFFFF' : textColor },
                    ]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: surfaceColor, paddingHorizontal: cardPadding },
          ]}>
          <View style={styles.avatarWrap}>
            {user?.profilePhotoUri ? (
              <Image source={{ uri: user.profilePhotoUri }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: tintColor }]}>
                <Text style={styles.avatarInitial}>{initial}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.greeting, { color: textColor }]}>
            {displayName ? `Hello, ${displayName}.` : 'Welcome back.'}
          </Text>
          {user?.email ? (
            <Text style={[styles.email, { color: textMuted }]}>{user.email}</Text>
          ) : null}
          <View style={styles.logoutRow}>
            <Pressable
              style={({ pressed }) => [
                styles.logout,
                { borderColor: tintColor, opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={handleLogout}>
              <Text style={[styles.logoutText, { color: tintColor }]}>Sign out</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  themeSection: {
    width: '100%',
  },
  themeSectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  themeToggleTrack: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    gap: 0,
  },
  themeToggleSegment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  themeToggleSegmentPressed: {
    opacity: 0.9,
  },
  themeToggleLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  wrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  card: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    borderRadius: 20,
    gap: 4,
    alignItems: 'center',
  },
  avatarWrap: {
    marginBottom: 16,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
  },
  avatarPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  email: {
    fontSize: 15,
    marginBottom: 24,
    textAlign: 'center',
  },
  logoutRow: {
    alignSelf: 'center',
    marginTop: 8,
  },
  logout: {
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderWidth: 1.5,
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
