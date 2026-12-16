import { useEffect, useRef, useState } from 'react'
import { themes } from '../data'
import ThemeItem from './ThemeItem'
import { FaCog } from 'react-icons/fa'
import { BsSun, BsMoon } from 'react-icons/bs'
import "./Themes.css"

const parseHsl = (hslColor) => {
    const match = hslColor.match(
        /hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/i
    );
    if (!match) return null;
    return match.slice(1).map(Number);
};

const getVividColor = (hslColor) => {
    const parsed = parseHsl(hslColor);
    if (!parsed) return hslColor;

    const [hue, saturation, lightness] = parsed;
    const vividSaturation = Math.min(100, saturation + 14);
    const vividLightness = Math.min(70, lightness + 5);

    return `hsl(${hue}, ${vividSaturation}%, ${vividLightness}%)`;
};

const getContrastText = (hslColor) => {
    const parsed = parseHsl(hslColor);
    if (!parsed) return '#fff';

    const [hue, saturation, lightness] = parsed;
    const sat = saturation / 100;
    const light = lightness / 100;
    const a = sat * Math.min(light, 1 - light);
    const channel = (n) => {
        const k = (n + hue / 30) % 12;
        return light - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
    };
    const rgb = [channel(0), channel(8), channel(4)].map((v) => {
        const value = Math.round(v * 255) / 255;
        return value <= 0.03928
            ? value / 12.92
            : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    const luminance = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    const contrastWhite = 1.05 / (luminance + 0.05);
    const contrastDark = (luminance + 0.05) / (0.005 + 0.05);

    return contrastWhite >= contrastDark ? '#fff' : 'hsl(0, 0%, 7%)';
};

const getStorageColor = () => {
    const color = localStorage.getItem('color');
    const darkColor = localStorage.getItem('darkColor');

    if (color && darkColor) {
        return [color, darkColor];
    }

    return ['hsl(225, 73%, 57%)', 'hsl(225, 73%, 47%)'];
}

const getStorageTheme = () => {
    let theme = 'dark-theme';
    if(localStorage.getItem('theme')) {
        theme = localStorage.getItem('theme');
    }

    return theme;
}

const Themes = () => {
    const [showSwitcher, setShowSwitcher] = useState(false);
    const [color, setColor] = useState(getStorageColor()[0])
    const [darkColor, setDarkColor] = useState(getStorageColor()[1])
    const [theme, setTheme] = useState(getStorageTheme());
    const openButtonRef = useRef(null);
    const panelRef = useRef(null);

    const changeColor = (newColor, newDarkColor) => {
        setColor(newColor);
        setDarkColor(newDarkColor);
    };

    const toggleTheme = () => {
        if (theme === 'light-theme') {
            setTheme('dark-theme');
        } else {
            setTheme('light-theme');
        }
    }

    const closeSwitcher = (restoreFocus = false) => {
        setShowSwitcher(false);
        if (restoreFocus) openButtonRef.current?.focus();
    };

    const isLightTheme = theme === 'light-theme';

    useEffect(() => {
        document.documentElement.style.setProperty('--first-color', color)
        document.documentElement.style.setProperty('--first-color-dark', darkColor)
        document.documentElement.style.setProperty(
            '--first-color-vivid',
            getVividColor(color)
        )
        document.documentElement.style.setProperty(
            '--text-on-primary',
            getContrastText(color)
        )
        localStorage.setItem('color', color)
        localStorage.setItem('darkColor', darkColor)
    }, [color, darkColor])

    useEffect(() => {
        document.documentElement.className = theme;
        localStorage.setItem('theme', theme)
    }, [theme])

    useEffect(() => {
        if (panelRef.current) {
            panelRef.current.inert = !showSwitcher;
        }
    }, [showSwitcher]);

    useEffect(() => {
        if (!showSwitcher) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeSwitcher(true);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [showSwitcher]);

    return (
        <div
            className={`${showSwitcher ? 'show-switcher' : ''} style_switcher`}
        >
            <button
                ref={openButtonRef}
                type="button"
                className="style_switcher-toggler"
                onClick={() => setShowSwitcher((prev) => !prev)}
                aria-label={showSwitcher ? 'Fechar personalização' : 'Abrir personalização'}
                aria-expanded={showSwitcher}
                aria-controls="theme-panel"
                title={showSwitcher ? 'Fechar personalização' : 'Abrir personalização'}
            >
                <FaCog aria-hidden="true" />
            </button>
            <button
                type="button"
                className="theme_toggler"
                onClick={toggleTheme}
                aria-label={isLightTheme ? 'Ativar tema escuro' : 'Ativar tema claro'}
                title={isLightTheme ? 'Ativar tema escuro' : 'Ativar tema claro'}
            >
                {isLightTheme ? (
                    <BsMoon aria-hidden="true" />
                ) : (
                    <BsSun aria-hidden="true" />
                )}
            </button>
            <div
                id="theme-panel"
                ref={panelRef}
                className="style_switcher-content"
                aria-hidden={!showSwitcher}
                aria-labelledby="theme-panel-title"
            >
                <p id="theme-panel-title" className="style_switcher-title">
                    Personalização
                </p>
                <div
                    className="style_switcher-items"
                    role="group"
                    aria-label="Cores do tema"
                >
                    {themes.map((themeItem, index) => {
                        return (
                            <ThemeItem
                                key={index}
                                {...themeItem}
                                changeColor={changeColor}
                                selected={color === themeItem.color}
                            />
                        )
                    })}
                </div>

                <button
                    type="button"
                    className="style_switcher-close"
                    onClick={() => closeSwitcher(true)}
                    aria-label="Fechar personalização"
                >
                    &times;
                </button>
            </div>
        </div>
    )
}

export default Themes
