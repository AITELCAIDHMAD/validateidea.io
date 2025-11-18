import { ConfigProvider, theme as antdTheme } from 'antd';
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
    darkMode: true,
    toggleDarkMode: (checked: boolean) => { },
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
        // Update document class when darkMode changes using selector
        const root = document.querySelector('html');
        if (root) {
            if (darkMode) {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
        }
    }, [darkMode]);

    const toggleDarkMode = (checked: boolean) => {
        console.log('toggleDarkMode')
        setDarkMode(checked);
        localStorage.setItem('darkMode', String(checked));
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
export const useTheme = () => useContext(ThemeContext);