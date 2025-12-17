import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
  toggleTheme: () => void;
  title: string;
  user?: string;
  onLogout?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, darkMode, toggleTheme, title, user, onLogout }) => {
  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      {/* Header with Glassmorphism - More transparent/dark in dark mode */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-black/50 backdrop-blur-md shadow-sm border-b border-gray-200/50 dark:border-white/5 transition-colors duration-500 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-primary to-blue-600 text-white p-2 rounded-xl shadow-lg font-bold text-xl">
              CX
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight sm:block hidden tracking-tight">
                SMPN 110 JAKARTA
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                {title}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300 hidden sm:block bg-gray-100 dark:bg-white/5 px-3 py-1 rounded-full border border-gray-200 dark:border-white/10">
                Hai, {user}
              </span>
            )}
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100/50 dark:bg-white/5 text-amber-500 dark:text-yellow-300 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300 focus:outline-none ring-2 ring-transparent focus:ring-primary border border-gray-200 dark:border-white/5"
              title={darkMode ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                // Sun Icon
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ) : (
                // Moon Icon
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-indigo-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 rounded-full bg-red-100/50 dark:bg-red-900/10 text-red-500 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/20 transition-all duration-300 focus:outline-none ring-2 ring-transparent focus:ring-red-500 border border-red-200 dark:border-red-500/20"
                title="Keluar Aplikasi"
                aria-label="Logout"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 transition-colors duration-300 relative z-10">
        {children}
      </main>

      <footer className="bg-white/60 dark:bg-black/30 backdrop-blur-md border-t border-gray-200/50 dark:border-white/5 mt-auto no-print transition-colors duration-500">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {/* Ubah text-gray-500 menjadi text-black dark:text-white agar terlihat jelas */}
          <p className="text-center text-sm text-black dark:text-white font-medium shadow-black/10 dark:shadow-black/50 text-shadow-sm">
            &copy; {new Date().getFullYear()} Jurnal 7 Kebiasaan Anak Indonesia Hebat.
          </p>
        </div>
      </footer>
    </div>
  );
};