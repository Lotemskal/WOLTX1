import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const login = (data) => setSession({ token: data.token, user: data.user });
  const logout = () => setSession(null);
  const updateUser = (changes) => setSession((current) => current ? { ...current, user: { ...current.user, ...changes } } : current);
  return <AuthContext.Provider value={{ userToken: session?.token || null, user: session?.user || null, login, logout, updateUser }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
