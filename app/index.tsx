import { Redirect } from 'expo-router';

import { useAuth } from '@/contexts/auth-context';

export default function Index() {
  const { isAuthenticated, needsAccountSetup } = useAuth();

  if (!isAuthenticated) return <Redirect href="/(auth)/login" />;
  if (needsAccountSetup) return <Redirect href="/account-setup" />;
  return <Redirect href="/(tabs)" />;
}
