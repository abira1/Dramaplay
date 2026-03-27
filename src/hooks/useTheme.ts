import { useState, useEffect } from 'react';

export function useTheme() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [themeColor, setThemeColor] = useState('#f39c12');

  useEffect(() => {
    const storedMode = localStorage.getItem('lightMode') === 'true';
    const storedColor = localStorage.getItem('themeColor') || '#f39c12';

    setIsLightMode(storedMode);
    setThemeColor(storedColor);

    if (storedMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }

    document.documentElement.style.setProperty('--theme-color', storedColor);
  }, []);

  const toggleLightMode = (light: boolean) => {
    setIsLightMode(light);
    localStorage.setItem('lightMode', String(light));
    if (light) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  };

  const changeThemeColor = (color: string) => {
    const mainColor = color.includes('gradient') ?
    color.match(/#[a-f0-9]{6}/gi)?.[0] || color :
    color;
    setThemeColor(mainColor);
    localStorage.setItem('themeColor', mainColor);
    document.documentElement.style.setProperty('--theme-color', mainColor);
  };

  return { isLightMode, toggleLightMode, themeColor, changeThemeColor };
}