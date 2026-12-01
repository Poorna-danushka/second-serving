import React from 'react';
import { Text } from 'react-native';
import { Action, Page, styles } from '../../shared/ui';

type HomeScreenProps = {
  firstName: string;
  errorMessage: string;
  isLoggingOut: boolean;
  onLogout: () => void;
};

export function HomeScreen({
  firstName,
  errorMessage,
  isLoggingOut,
  onLogout,
}: HomeScreenProps) {
  return (
    <Page>
      <Text style={styles.brand}>Second Serving</Text>

      <Text accessibilityRole="header" style={styles.title}>
        Welcome, {firstName}
      </Text>

      {!!errorMessage && (
        <Text accessibilityRole="alert" style={styles.error}>
          {errorMessage}
        </Text>
      )}

      <Action
        secondary
        disabled={isLoggingOut}
        label="Log out"
        onPress={onLogout}
      />
    </Page>
  );
}