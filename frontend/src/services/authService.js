import { resetThemeToLight } from './themeService.js';

export async function login(username, password) {
  const response = await fetch('/api/tokens', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!response.ok) {
    let errorMsg = 'Login failed';
    try {
      const data = await response.json();
      errorMsg = data.error || errorMsg;
    } catch {
      // Ignore JSON parsing error and fallback to default message
    }
    throw new Error(errorMsg);
  }

  let data;
  try {
    data = await response.json();
  } catch (e) {
    throw new Error('Invalid response format from server', { cause: e });
  }

  // Store user session information
  const token = data.token || data.userId;
  localStorage.setItem('user-token', token);
  localStorage.setItem('user-id', data.userId || '');
  
  if (data.user) {
    localStorage.setItem('user-info', JSON.stringify(data.user));
  } else {
    localStorage.setItem('user-info', JSON.stringify({ username }));
  }

  return data;
}

export async function register(userData) {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });

  if (!response.ok) {
    let errorMsg = 'Registration failed';
    try {
      const data = await response.json();
      errorMsg = data.error || errorMsg;
    } catch {
      // Ignore JSON parsing error and fallback to default message
    }
    throw new Error(errorMsg);
  }

  // The register endpoint returns 201 Created with no body (ends the response),
  // so we should not attempt to parse JSON on success.
  return { success: true };
}

export function logout() {
  localStorage.removeItem('user-token');
  localStorage.removeItem('user-id');
  localStorage.removeItem('user-info');
  resetThemeToLight();
}

export function isAuthenticated() {
  return !!localStorage.getItem('user-token');
}

export function getToken() {
  return localStorage.getItem('user-token');
}

export function getCurrentUser() {
  const info = localStorage.getItem('user-info');
  if (!info) return null;

  try {
    return JSON.parse(info);
  } catch {
    return null;
  }
}
