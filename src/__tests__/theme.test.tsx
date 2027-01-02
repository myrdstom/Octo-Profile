import { beforeEach, expect, test, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import ThemeToggle from '../components/SiteHeader/ThemeToggle';
import { applyTheme, getPreferredTheme } from '../helpers/theme';

const setSystemDark = (matches: boolean) => {
    window.matchMedia = (() => ({ matches })) as any;
};

beforeEach(() => {
    localStorage.clear();
    setSystemDark(false);
    applyTheme('light');
});

test('follows the system setting until a theme is chosen', () => {
    expect(getPreferredTheme()).toBe('light');
    setSystemDark(true);
    expect(getPreferredTheme()).toBe('dark');
});

test('switches the theme and remembers the choice', () => {
    const { getByLabelText } = render(<ThemeToggle />);
    fireEvent.click(getByLabelText('Switch to dark mode'));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(getPreferredTheme()).toBe('dark');

    fireEvent.click(getByLabelText('Switch to light mode'));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(getPreferredTheme()).toBe('light');
});

test('still works when the browser blocks storage', () => {
    const blocked = () => {
        throw new Error('Blocked');
    };
    const read = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    const { getByLabelText } = render(<ThemeToggle />);
    fireEvent.click(getByLabelText('Switch to dark mode'));

    expect(write).toHaveBeenCalled();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(getPreferredTheme()).toBe('light');
    read.mockRestore();
    write.mockRestore();
});
