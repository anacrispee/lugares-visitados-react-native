import { createContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme } from './themes';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const colorScheme = useColorScheme();
    const [theme, setTheme] = useState(lightTheme);
    
    const value = useMemo(() => ({
        theme,
        setTheme
    }), [theme, setTheme]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}