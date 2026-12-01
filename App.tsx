import React, { useCallback, useEffect, useState } from 'react';
import { StatusBar, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Action, Page, styles } from './src/shared/ui';
import { ApiError, currentUser, type Profile } from './src/features/auth/api';
import { AuthScreen } from './src/features/auth/AuthScreen';
import { clearToken, readToken } from './src/features/auth/session';

function SessionGate() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'retry'>('loading');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const restore = useCallback(async () => {
    setPhase('loading');
    setMessage('');
    try {
      const token = await readToken();
      if (token) {
        try {
          setProfile(await currentUser(token));
        } catch (error) {
          if (
            !(error instanceof ApiError && [401, 403].includes(error.status))
          ) {
            throw error;
          }
          await clearToken();
          setMessage('Your session expired. Please log in again.');
        }
      }
      setPhase('ready');
    } catch {
      setMessage(
        'Could not restore your session. Check your connection and retry.',
      );
      setPhase('retry');
    }
  }, []);
  useEffect(() => {
    restore();
  }, [restore]);

  async function logout() {
    setBusy(true);
    try {
      await clearToken();
      setProfile(null);
      setMessage('');
      setPhase('ready');
    } catch {
      setMessage('Could not clear the session. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (phase === 'loading') {
    return (
      <Page>
        <Text style={styles.copy}>Opening Second Serving…</Text>
      </Page>
    );
  }
  if (phase === 'retry') {
    return (
      <Page>
        <Text style={styles.copy}>{message}</Text>
        <Action label="Retry" onPress={restore} />
        <Action disabled={busy} secondary label="Log out" onPress={logout} />
      </Page>
    );
  }
  if (!profile) {
    return (
      <AuthScreen
        initialMessage={message}
        onLogin={user => {
          setMessage('');
          setProfile(user);
        }}
      />
    );
  }
  return (
    <Page>
      <Text style={styles.brand}>Second Serving</Text>
      <Text accessibilityRole="header" style={styles.title}>
        Welcome, {profile.firstName}
      </Text>
      {!!message && (
        <Text accessibilityRole="alert" style={styles.error}>
          {message}
        </Text>
      )}
      <Action secondary disabled={busy} label="Log out" onPress={logout} />
    </Page>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SessionGate />
    </SafeAreaProvider>
  );
}
