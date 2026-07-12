import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);

  const login = (authData) => {
    setUserToken(authData?.token || null);
    setUser(authData?.user || null);
  };

  const logout = () => {
    setUserToken(null);
    setUser(null);
  };

  const updateUser = (changes) => setUser((prev) => (prev ? { ...prev, ...changes } : null));

  return (
    <AuthContext.Provider value={{ userToken, user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
