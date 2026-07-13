import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPersistedSession = async () => {
      try {
        const token = await SecureStore.getItemAsync('userToken');
        const userDataStr = await SecureStore.getItemAsync('userData');
        if (token && userDataStr) {
          setUserToken(token);
          setUser(JSON.parse(userDataStr));
        }
      } catch (err) {
        console.warn('Failed to load persisted auth session:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadPersistedSession();
  }, []);

  const login = async (authData) => {
    const token = authData?.token || null;
    const userData = authData?.user || null;

    setUserToken(token);
    setUser(userData);

    try {
      if (token && userData) {
        await SecureStore.setItemAsync('userToken', token);
        await SecureStore.setItemAsync('userData', JSON.stringify(userData));
      } else {
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('userData');
      }
    } catch (err) {
      console.warn('Failed to persist auth session:', err);
    }
  };

  const logout = async () => {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync('userToken'),
        SecureStore.deleteItemAsync('userData'),
      ]);
      setUserToken(null);
      setUser(null);
    } catch (err) {
      console.warn('Failed to clear persisted auth session:', err);
    }
  };

  const updateUser = (changes) => {
    setUser((prev) => {
      const updated = prev ? { ...prev, ...changes } : null;
      if (updated) {
        SecureStore.setItemAsync('userData', JSON.stringify(updated)).catch((err) =>
          console.warn('Failed to persist updated user session:', err)
        );
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ userToken, user, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
