import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useWindowDimensions } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';
import { useThemeColor } from '@/hooks/use-theme-color';

const BREAKPOINT = 380;

function getInitial(name: string | undefined): string {
  if (!name || !name.trim()) return '';
  return name.trim().charAt(0).toUpperCase();
}

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const isNarrow = width < BREAKPOINT;
  const backgroundColor = useThemeColor({}, 'background');
  const surfaceColor = useThemeColor({}, 'surface');
  const textColor = useThemeColor({}, 'text');
  const textMuted = useThemeColor({}, 'textMuted');
  const tintColor = useThemeColor({}, 'tint');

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
