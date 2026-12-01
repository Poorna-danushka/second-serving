import React, { useRef, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Action, Page, styles } from '../../shared/ui';
import { login, register, type Profile } from './api';
import { saveToken } from './session';
import { validate, type Fields, type Mode } from './validation';

const empty: Fields = { firstName: '', username: '', password: '' };
const labels: Fields = {
  firstName: 'First name',
  username: 'Username',
  password: 'Password',
};

export function AuthScreen({
  onLogin,
  initialMessage,
}: {
  onLogin: (user: Profile) => void;
  initialMessage: string;
}) {
  const [mode, setMode] = useState<Mode>('login');
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [message, setMessage] = useState(initialMessage);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const signingIn = mode === 'login';
  const keys: (keyof Fields)[] = signingIn
    ? ['username', 'password']
    : ['firstName', 'username', 'password'];

  function switchMode(next: Mode) {
    setMode(next);
    setMessage('');
    setErrors({});
    setFields(empty);
  }

  async function submit() {
    if (lock.current) {
      return;
    }
    const issues = validate(mode, fields);
    setErrors(issues);
    setMessage('');
    if (Object.keys(issues).length) {
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      if (signingIn) {
        const session = await login(fields.username.trim(), fields.password);
        await saveToken(session.token);
        onLogin(session.profile);
      } else {
        await register(
          fields.firstName.trim(),
          fields.username.trim(),
          fields.password,
        );
        switchMode('login');
        setMessage(
          'Registration simulated. Sign in with the demo account below.',
        );
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Please try again.');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <Page>
      <Text style={styles.brand}>Second Serving</Text>
      <Text accessibilityRole="header" style={styles.title}>
        {signingIn ? 'Log in' : 'Create account'}
      </Text>
      {keys.map(key => (
        <View key={key} style={styles.field}>
          <Text style={styles.copy}>{labels[key]}</Text>
          <TextInput
            accessibilityLabel={labels[key]}
            style={styles.input}
            value={fields[key]}
            editable={!busy}
            autoCapitalize={key === 'firstName' ? 'words' : 'none'}
            autoCorrect={false}
            secureTextEntry={key === 'password'}
            returnKeyType={key === 'password' ? 'done' : 'default'}
            onSubmitEditing={key === 'password' ? submit : undefined}
            onChangeText={value => {
              setFields(previous => ({ ...previous, [key]: value }));
              setErrors(previous => ({ ...previous, [key]: undefined }));
            }}
          />
          {errors[key] && (
            <Text accessibilityRole="alert" style={styles.error}>
              {errors[key]}
            </Text>
          )}
        </View>
      ))}
      {!!message && (
        <Text accessibilityRole="alert" style={styles.copy}>
          {message}
        </Text>
      )}
      <Action
        disabled={busy}
        label={busy ? 'Please wait…' : signingIn ? 'Log in' : 'Create account'}
        onPress={submit}
      />
      <Action
        disabled={busy}
        secondary
        label={signingIn ? 'Create account' : 'Back to login'}
        onPress={() => switchMode(signingIn ? 'register' : 'login')}
      />
      <Text style={styles.copy} selectable>
        {signingIn
          ? 'Demo username: emilys\nDemo password: emilyspass'
          : 'For this simulated registration, use example details.'}
      </Text>
    </Page>
  );
}
