import { useState, useEffect } from 'react';
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs';

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-outline-premium rounded-circle d-flex align-items-center justify-content-center p-0"
      style={{ width: '40px', height: '40px', border: 'none' }}
      aria-label="Toggle Dark Mode"
    >
      {isDarkMode ? <BsSunFill size={18} color="#06B6D4" /> : <BsMoonStarsFill size={18} color="#7C3AED" />}
    </button>
  );
};

export default DarkModeToggle;
