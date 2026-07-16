import React, { createContext, useContext, useState } from 'react';

export const ACCENTS = [
  { name: 'Wolt blue', value: '#00A6D6' }, { name: 'Rose pink', value: '#E94B87' },
  { name: 'Purple', value: '#7957D5' }, { name: 'Fresh green', value: '#249B6B' },
  { name: 'Sunset orange', value: '#E76F3C' },
];
const PreferencesContext = createContext(null);
export function PreferencesProvider({ children }) {
  const [accent, setAccent] = useState(ACCENTS[0].value);
  const [managementMode, setManagementMode] = useState(false);
  return (
    <PreferencesContext.Provider value={{ accent, setAccent, managementMode, setManagementMode }}>
      {children}
    </PreferencesContext.Provider>
  );
}
export const usePreferences = () => useContext(PreferencesContext);
