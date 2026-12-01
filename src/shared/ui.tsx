import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const colours = {
  paper: '#FAF7F0',
  ink: '#242821',
  green: '#28533E',
  edge: '#71796F',
  error: '#963525',
  white: '#FFFFFF',
};
const space = { small: 8, medium: 16, page: 24 };
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colours.paper },
  body: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: space.page,
    gap: space.medium,
  },
  brand: { fontSize: 18, fontWeight: '600', color: colours.green },
  title: {
    fontSize: 36,
    color: colours.ink,
    fontFamily: Platform.select({ ios: 'Georgia', android: 'serif' }),
  },
  copy: { fontSize: 16, color: colours.ink },
  field: { gap: space.small },
  input: {
    minHeight: 50,
    borderColor: colours.edge,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 17,
    color: colours.ink,
    backgroundColor: colours.white,
  },
  error: { fontSize: 15, color: colours.error },
  button: {
    minHeight: 50,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  primary: { backgroundColor: colours.green },
  primaryLabel: { fontSize: 17, fontWeight: '600', color: colours.white },
  textLabel: { fontSize: 17, fontWeight: '600', color: colours.green },
  muted: { opacity: 0.7 },
});

export function Page({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.page}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.body}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Action({
  label,
  onPress,
  secondary = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        !secondary && styles.primary,
        (pressed || disabled) && styles.muted,
      ]}
    >
      <Text style={secondary ? styles.textLabel : styles.primaryLabel}>
        {label}
      </Text>
    </Pressable>
  );
}
