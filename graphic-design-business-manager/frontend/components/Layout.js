import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Layout({ children }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const pref = localStorage.getItem('pref-theme') === 'dark';
    setDark(pref);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('pref-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <nav className="p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
        <div className="text-xl font-semibold">The Chill Marketers</div>
        <div className="flex gap-4 items-center">
          <Link href="/">Dashboard</Link>
          <Link href="/sales">Sales</Link>
          <Link href="/categories">Categories</Link>
          <button onClick={() => setDark(d => !d)} className="ml-4 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700">{dark ? 'Light' : 'Dark'}</button>
        </div>
      </nav>
      <main className="p-6">{children}</main>
    </div>
  )
}
