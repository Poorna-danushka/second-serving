import { validate } from '../src/features/auth/validation';

const fields = { firstName: '', username: ' emilys ', password: 'secret' };

it('allows existing users to log in independently of registration requirements', () => {
  expect(validate('login', fields)).toEqual({});
});
it('requires a name and an eight-character password for registration', () => {
  expect(Object.keys(validate('register', fields)).sort()).toEqual([
    'firstName',
    'password',
  ]);
});
it('rejects a blank username and missing password', () => {
  expect(
    Object.keys(
      validate('login', { ...fields, username: '  ', password: '' }),
    ).sort(),
  ).toEqual(['password', 'username']);
});
