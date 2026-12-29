import React, { useState } from 'react';
import { applyTheme, getActiveTheme, saveTheme } from '../../helpers/theme';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(getActiveTheme);
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    const switchTheme = () => {
        applyTheme(nextTheme);
        saveTheme(nextTheme);
        setTheme(nextTheme);
    };

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            onClick={switchTheme}
        >
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
        </button>
    );
};

export default ThemeToggle;
