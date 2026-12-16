import { themes } from '../data'
import ThemeItem from './ThemeItem'
import { FaCog } from 'react-icons/fa'
import { BsSun, BsMoon } from 'react-icons/bs'
import "./Themes.css"
import { useEffect, useState } from 'react'

const getVividColor = (hslColor) => {
    const match = hslColor.match(
        /hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/i
    );

    if (!match) return hslColor;

    const [, hue, saturation, lightness] = match.map(Number);
    const vividSaturation = Math.min(100, saturation + 14);
    const vividLightness = Math.min(70, lightness + 5);

    return `hsl(${hue}, ${vividSaturation}%, ${vividLightness}%)`;
}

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

    const changeColor = (color, darkColor) => {
        setColor(color);
        setDarkColor(darkColor);
    };

    const toggleTheme = () => {
        if (theme === 'light-theme') {
            setTheme('dark-theme');
        } else {
            setTheme('light-theme');
        }
    }

    useEffect(() => {
        document.documentElement.style.setProperty('--first-color', color)        
        document.documentElement.style.setProperty('--first-color-dark', darkColor)
        document.documentElement.style.setProperty(
            '--first-color-vivid',
            getVividColor(color)
        )
        localStorage.setItem('color', color)
        localStorage.setItem('darkColor', darkColor)
    }, [color, darkColor])

    useEffect(() => {
        document.documentElement.className = theme;
        localStorage.setItem('theme', theme)
    }, [theme])

    return (
        <div>
            <div className={`${showSwitcher ? 'show-switcher' : ''} style_switcher`}>
                <div className="style_switcher-toggler" onClick={() => setShowSwitcher(!showSwitcher)}> 
                    <FaCog/>
                </div>
                <div className="theme_toggler" onClick={toggleTheme}>
                    {theme === 'light-theme' ? <BsMoon /> : <BsSun />}
                </div>
                <h3 className="style_switcher-title">
                    Style Switcher
                </h3>
                <div className="style_switcher-items">
                    {themes.map((theme, index) => {
                        return (
                            <ThemeItem key={index} {...theme} changeColor={changeColor}/>
                        )
                    })}
                </div>

                <div className="style_switcher-close" onClick={() => setShowSwitcher(!showSwitcher)}>&times;</div>
            </div> 
        </div>
    )
}

export default Themes