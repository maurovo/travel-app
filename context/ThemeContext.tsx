import React, {createContext, useContext, useState, ReactNode, useEffect, PropsWithChildren} from 'react'
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'

type ThemeContextType = {
  isDarkMode: boolean;
  toggleTheme: () => void;
  toggleUnit: () => void;
  unit: 'C' | 'F';
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@user_theme_preference';

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemTheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemTheme === 'dark')
  const [unit, setUnit] = useState<'C' | 'F'>('C')

  const toggleUnit = async () => {
    const newUnit = unit === 'C' ? 'F' : 'C'
    setUnit(newUnit)
    await AsyncStorage.setItem('@user_unit', newUnit)
  }

  useEffect(() => {
    const loadSavedTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY)
        if (savedTheme !== null) {
          setIsDarkMode(savedTheme === 'dark')
        } else {
          setIsDarkMode(systemTheme === 'dark')
        }
      } catch (e) {
        console.error('Fout bij laden thema:', e)
      }
    }

    void loadSavedTheme()
  }, [systemTheme])

  const toggleTheme = async () => {
    try {
      const newMode = !isDarkMode
      setIsDarkMode(newMode)
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newMode ? 'dark' : 'light')
    } catch (e) {
      console.error('Fout bij opslaan thema:', e)
    }
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, unit, toggleUnit }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};