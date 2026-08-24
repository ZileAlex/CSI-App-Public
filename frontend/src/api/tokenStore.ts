const TOKEN_KEY = 'pocker_auth_token';

let currentToken: string | null = null;

function readStored(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  currentToken = token;
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {}
}

export function getToken(): string | null {
  if (currentToken) {
    return currentToken;
  }
  currentToken = readStored();
  return currentToken;
}

export function clearToken() {
  setToken(null);
}
