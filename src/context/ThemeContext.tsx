;

import { ConfigProvider, theme as antdTheme } from 'antd';
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
    darkMode: true,
    toggleDarkMode: () => { },
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        // Check if user has a stored preference first
        const storedPreference = localStorage.getItem('darkMode');

        if (storedPreference !== null) {
            const isDarkMode = storedPreference === 'true';
            setDarkMode(isDarkMode);
        } else {
            // If no stored preference, check system preference
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setDarkMode(systemPrefersDark);
            localStorage.setItem('darkMode', String(systemPrefersDark));
        }

        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e: MediaQueryListEvent) => {
            if (localStorage.getItem('darkMode') === null) {
                setDarkMode(e.matches);
                localStorage.setItem('darkMode', String(e.matches));
            }
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        // Update document class when darkMode changes
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const toggleDarkMode = () => {
        setDarkMode(prev => {
            const newValue = !prev;
            localStorage.setItem('darkMode', String(newValue));
            return newValue;
        });
    };

    return (
        <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
            <ConfigProvider
                theme={{
                    algorithm: darkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
                    token: {
                        fontSize: 14,
                        colorPrimary: '#6366f1',
                    },
                }}
            >
                {children}
            </ConfigProvider>
        </ThemeContext.Provider>
    );
}
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);