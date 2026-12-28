import { createContext, useContext, useState, type ReactNode } from 'react';

type Theme = 'Light' | 'Dark';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = () => {
  const value = useContext(ThemeContext);
  if (value === undefined) {
    throw new Error('theme is not alloved');
  }
  return value;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('Light');

  const toggleTheme = () => {
    if (theme === 'Light') {
      return setTheme('Dark');
    }
    return setTheme('Light');
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
