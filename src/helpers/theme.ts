export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'octo-profile-theme';

/** Storage can be blocked by the browser, in which case the choice lasts until reload. */
const readSavedTheme = () => {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

export const saveTheme = (theme: Theme) => {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Nothing to do: the theme is still applied to the current page.
    }
};

export const getPreferredTheme = (): Theme => {
    const saved = readSavedTheme();
    if (saved === 'light' || saved === 'dark') {
        return saved;
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const getActiveTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export const applyTheme = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
};
