import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useState } from 'react';
import { z } from 'zod';

import { useAuth } from '@/contexts/auth-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Input } from '@/components/ui/input';

const accountSetupSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  homepageRedirect: z
    .union([z.string().url('Enter a valid URL'), z.literal('')])
    .optional(),
});

type AccountSetupForm = z.infer<typeof accountSetupSchema>;

const BREAKPOINT = 380;

export default function AccountSetupScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { completeAccountSetup, user } = useAuth();
  const [profilePhotoUri, setProfilePhotoUri] = useState<string | null>(null);
  const isNarrow = width < BREAKPOINT;
  const backgroundColor = useThemeColor({}, 'background');
  const surfaceColor = useThemeColor({}, 'surface');
  const textColor = useThemeColor({}, 'text');
  const textMuted = useThemeColor({}, 'textMuted');
  const tintColor = useThemeColor({}, 'tint');
  const inputBorder = useThemeColor({}, 'inputBorder');

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AccountSetupForm>({
    resolver: zodResolver(accountSetupSchema),
    defaultValues: { firstName: '', lastName: '', homepageRedirect: '' },
  });

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Allow access to your photos to add a profile photo.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setProfilePhotoUri(result.assets[0].uri);
    }
  };

  const onSubmit = handleSubmit((data) => {
    completeAccountSetup({
      profilePhotoUri: profilePhotoUri ?? undefined,
      firstName: data.firstName,
      lastName: data.lastName,
      homepageRedirect: data.homepageRedirect || undefined,
    });
    router.replace('/(tabs)');
  });

  if (!user) {
    router.replace('/(auth)/login');
    return null;
  }

  const horizontalMargin = isNarrow ? 12 : 20;
  const contentPadding = isNarrow ? 20 : 28;

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingVertical: isNarrow ? 24 : 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: surfaceColor,
              marginHorizontal: horizontalMargin,
              paddingHorizontal: contentPadding,
            },
          ]}>
        <Text style={[styles.title, { color: textColor }]}>Account setup</Text>
        <Text style={[styles.subtitle, { color: textMuted }]}>
          Add your profile details. You can change these later.
        </Text>

        <Pressable onPress={pickImage} style={styles.photoWrap}>
          {profilePhotoUri ? (
            <Image source={{ uri: profilePhotoUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatarPlaceholder, { borderColor: inputBorder }]}>
              <Text style={[styles.avatarText, { color: textMuted }]}>+ Photo</Text>
            </View>
          )}
        </Pressable>

        <View style={styles.form}>
          <Input control={control} name="firstName" label="First name" />
          <Input control={control} name="lastName" label="Last name" />
          <Input
            control={control}
            name="homepageRedirect"
            label="Homepage redirect (optional URL)"
            placeholder="https://..."
            keyboardType="url"
          />
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: tintColor, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={onSubmit}
            disabled={isSubmitting}>
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Continue to Homepage</Text>
            )}
          </Pressable>
        </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  content: {
    paddingVertical: 32,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.8,
    marginBottom: 24,
  },
  photoWrap: {
    alignSelf: 'center',
    marginBottom: 28,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    opacity: 0.7,
  },
  form: {
    marginBottom: 24,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
