import * as Keychain from 'react-native-keychain';

const service = 'com.secondserving.session';
export async function readToken() {
  const entry = await Keychain.getGenericPassword({ service });
  return entry ? entry.password : null;
}
export async function saveToken(token: string) {
  const stored = await Keychain.setGenericPassword('session', token, {
    service,
    accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
  if (!stored) {
    throw new Error(
      'Your phone could not save the session. Try signing in again.',
    );
  }
}
export async function clearToken() {
  await Keychain.resetGenericPassword({ service });
  if (await readToken()) {
    throw new Error('Your session could not be cleared. Try again.');
  }
}
