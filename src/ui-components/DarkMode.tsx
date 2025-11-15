import { Switch } from 'antd';
import { useTheme } from '../context/ThemeContext';

export default function DarkMode() {
    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <div className="flex items-center gap-10px m-4px ">
            <div className={`flex items-center gap-4px transition-colors duration-200 m-2px ${darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="5" />
                    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 1v2" />
                        <path d="M12 21v2" />
                        <path d="M4.22 4.22l1.42 1.42" />
                        <path d="M18.36 18.36l1.42 1.42" />
                        <path d="M1 12h2" />
                        <path d="M21 12h2" />
                        <path d="M4.22 19.78l1.42-1.42" />
                        <path d="M18.36 5.64l1.42-1.42" />
                    </g>
                </svg>
            </div>
            <Switch
                data-tooltip-id="global"
                data-tooltip-content={darkMode ? "Turn on Light Mode" : "Turn on Dark Mode"}
                checked={darkMode}
                onChange={(checked: boolean) => {
                    toggleDarkMode(checked);
                }}
                size="small"
                checkedChildren="🌙"
                unCheckedChildren="☀️"
                className="mx-10px my-4px ml-1 mr-1"
            />

            <div className={`flex items-center gap-4px transition-colors duration-200 m-2px ${darkMode ? 'text-blue-400' : 'text-gray-400'
                }`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            </div>
        </div>
    );
}