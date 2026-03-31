import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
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
import { z } from 'zod';

import { useAuth } from '@/contexts/auth-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Input } from '@/components/ui/input';

const registerSchema = z
  .object({
    email: z.string().min(1, 'Email is required').email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const BREAKPOINT = 380;

export default function RegisterScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { register: doRegister, signInWithGoogle } = useAuth();
  const isNarrow = width < BREAKPOINT;
  const backgroundColor = useThemeColor({}, 'background');
  const surfaceColor = useThemeColor({}, 'surface');
  const textColor = useThemeColor({}, 'text');
  const textMuted = useThemeColor({}, 'textMuted');
  const tintColor = useThemeColor({}, 'tint');

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await doRegister(data.email, data.password);
      router.replace('/account-setup');
    } catch (error: any) {
      const message = error?.message ?? 'Unable to create account. Please try again.';
      Alert.alert('Sign up failed', message);
    }
  });

  const onGoogleRegister = async () => {
    try {
      await signInWithGoogle();
      router.replace('/account-setup');
    } catch (error: any) {
      const message = error?.message ?? 'Unable to sign up with Google. Please try again.';
      Alert.alert('Google sign-up failed', message);
    }
  };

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
        <Text style={[styles.title, { color: textColor }]}>Create account</Text>
        <Text style={[styles.subtitle, { color: textMuted }]}>
          Enter your details to get started.
        </Text>

        <View style={styles.form}>
          <Input control={control} name="email" label="Email" keyboardType="email-address" />
          <Input control={control} name="password" label="Password" secureTextEntry />
          <Input
            control={control}
            name="confirmPassword"
            label="Confirm password"
            secureTextEntry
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
              <Text style={styles.buttonText}>Sign up</Text>
            )}
          </Pressable>
          <View style={styles.dividerContainer}>
            <View style={[styles.dividerLine, { backgroundColor: textMuted }]} />
            <Text style={[styles.dividerText, { color: textMuted }]}>or</Text>
            <View style={[styles.dividerLine, { backgroundColor: textMuted }]} />
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.secondaryButton,
              { borderColor: tintColor, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={onGoogleRegister}
            disabled={isSubmitting}>
            <Text style={[styles.secondaryButtonText, { color: tintColor }]}>
              Continue with Google
            </Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: textColor }]}>Already have an account? </Text>
          <Link href="/(auth)/login" asChild>
            <Pressable>
              <Text style={[styles.link, { color: tintColor }]}>Sign in</Text>
            </Pressable>
          </Link>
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
    marginBottom: 32,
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
  secondaryButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    borderWidth: 1,
    marginTop: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginBottom: 4,
    gap: 8,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    opacity: 0.5,
  },
  dividerText: {
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 15,
  },
  link: {
    fontSize: 15,
    fontWeight: '600',
  },
});
