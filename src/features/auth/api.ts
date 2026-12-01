const base = 'https://dummyjson.com';

export type Profile = { id: number; firstName: string };
type Method = 'GET' | 'POST';

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function request(
  path: string,
  method: Method,
  body?: object,
  token?: string,
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(base + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
      signal: controller.signal,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new ApiError(
        data?.message || 'Request failed. Please try again.',
        response.status,
      );
    }
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new Error(
      'Could not reach the account service. Check your connection and try again.',
    );
  } finally {
    clearTimeout(timer);
  }
}

function readProfile(value: Partial<Profile>): Profile {
  if (typeof value?.id !== 'number' || typeof value.firstName !== 'string') {
    throw new Error('The account service returned an incomplete profile.');
  }
  return { id: value.id, firstName: value.firstName };
}

export async function login(username: string, password: string) {
  const data = await request('/auth/login', 'POST', {
    username,
    password,
    expiresInMins: 60,
  });
  if (typeof data?.accessToken !== 'string' || !data.accessToken) {
    throw new Error('The account service did not return a session.');
  }
  return { profile: readProfile(data), token: data.accessToken as string };
}

export async function currentUser(token: string) {
  return readProfile(await request('/auth/me', 'GET', undefined, token));
}

export async function register(
  firstName: string,
  username: string,
  password: string,
) {
  await request('/users/add', 'POST', { firstName, username, password });
}
