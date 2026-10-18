import { moonIcon, sunIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useLayoutEffect, useRef, useState } from 'react';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'needle-daw-theme';

function getInitialTheme(): Theme {
    try {
        const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
        if (stored === 'dark' || stored === 'light') return stored;
    } catch (error) {
        console.error(error);
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function ThemeToggler() {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);
    const themeSwitchGeneration = useRef(0);

    useLayoutEffect(() => {
        const root = document.documentElement;
        const generation = ++themeSwitchGeneration.current;
        root.classList.add('theme-switching');
        root.classList.toggle('dark', theme === 'dark');
        root.classList.toggle('light', theme === 'light');

        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            console.error('Failed to save theme to localStorage:', error);
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (themeSwitchGeneration.current === generation) root.classList.remove('theme-switching');
            });
        });

        return () => {
            themeSwitchGeneration.current += 1;
            root.classList.remove('theme-switching');
        };
    }, [theme]);

    const toggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    const isDark = theme === 'dark';

    const themeConfigs = [
        ['sun', isDark, sunIcon, 'icon-color-sun', 'theme-toggler-icon-hidden-left'],
        ['moon', !isDark, moonIcon, 'icon-color-moon', 'theme-toggler-icon-hidden-right'],
    ] as [string, boolean, IconifyIcon, string, string][];

    return (
        <button
            id="theme-toggler"
            onClick={toggle}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            aria-pressed={isDark}
            className="theme-toggler-btn daw-theme-toggle"
        >
            <div className="theme-toggler-icon-container">
                {themeConfigs.map(([id, isVisible, icon, colorClass, rotateClass]) => (
                    <span key={id} className={`theme-toggler-icon ${isVisible ? 'theme-toggler-icon-visible' : rotateClass}`}>
                        <Icon icon={icon} className={`icon-lg ${colorClass}`} />
                    </span>
                ))}
            </div>

            <span className="theme-toggler-label">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
    );
}
