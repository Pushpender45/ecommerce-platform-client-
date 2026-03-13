import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl glass hover:bg-primary/10 transition-all duration-300 text-text-muted hover:text-primary group relative overflow-hidden"
            aria-label="Toggle theme"
        >
            <div className={`transition-all duration-500 transform ${isDarkMode ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'}`}>
                <Moon size={20} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 transform ${!isDarkMode ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
                <Sun size={20} className="group-hover:scale-110 transition-transform" />
            </div>
        </button>
    );
};

export default ThemeToggle;
