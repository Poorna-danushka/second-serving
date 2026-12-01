import { login, currentUser } from '../src/features/auth/api';

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

it('preserves the account service message for invalid credentials', async () => {
  globalThis.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => ({ message: 'Invalid credentials' }),
    });
  await expect(login('emilys', 'wrong')).rejects.toThrow('Invalid credentials');
});
it('refuses to open a session when a successful response omits its token', async () => {
  globalThis.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, firstName: 'Emily' }),
    });
  await expect(login('emilys', 'demo')).rejects.toThrow('session');
});
it('validates the restored bearer token against the profile endpoint', async () => {
  globalThis.fetch = jest
    .fn()
    .mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, firstName: 'Emily' }),
    });
  await expect(currentUser('test-token')).resolves.toEqual({
    id: 1,
    firstName: 'Emily',
  });
  expect(globalThis.fetch).toHaveBeenCalledWith(
    'https://dummyjson.com/auth/me',
    expect.objectContaining({
      headers: expect.objectContaining({ Authorization: 'Bearer test-token' }),
    }),
  );
});
