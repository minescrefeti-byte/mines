import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  // Verifica tema salvo no localStorage ao montar o componente
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDark(!isDark);
  };

  return (
    <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-900 text-black dark:text-white">
      <h1 className="text-xl font-bold">Meu Site</h1>
      <button
        onClick={toggleTheme}
        aria-label="Alternar tema"
        className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-royal"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </header>
  );
}
