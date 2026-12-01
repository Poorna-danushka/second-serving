export type Mode = 'login' | 'register';
export type Fields = { firstName: string; username: string; password: string };

export function validate(mode: Mode, fields: Fields) {
  const errors: Partial<Fields> = {};
  if (mode === 'register' && !fields.firstName.trim()) {
    errors.firstName = 'Enter your first name.';
  }
  if (!fields.username.trim()) {
    errors.username = 'Enter your username.';
  }
  if (!fields.password) {
    errors.password = 'Enter your password.';
  } else if (mode === 'register' && fields.password.length < 8) {
    errors.password = 'Use at least 8 characters.';
  }
  return errors;
}
