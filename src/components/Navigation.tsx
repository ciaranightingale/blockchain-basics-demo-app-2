import { Link, useLocation } from 'react-router-dom';
import { Home, Blocks, Coins, Key, Menu, X, AlertCircle, Book, Github, type LucideIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';

interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  external?: boolean;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/ecdsa', label: 'ECDSA Signatures', icon: Key },
  { path: '/blockchain', label: 'Proof of Stake Demo', icon: Blocks },
  { path: '/crypto', label: 'Crypto Demo', icon: Coins },
  { path: '/why-blockchain', label: 'Why Blockchain', icon: AlertCircle },
  { path: 'https://updraft.cyfrin.io/', label: 'Cyfrin Updraft', icon: Book, external: true },
  { path: 'https://github.com/Cyfrin/blockchain-basics-demo-app', label: 'GitHub', icon: Github, external: true },
];

const Navigation = () => {
  const location = useLocation();
  const { isDarkMode } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkBase =
    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors';
  const inactive =
    'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5';
  const active =
    'text-zinc-900 bg-zinc-100 dark:text-white dark:bg-white/10';

  return (
    <nav className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={isDarkMode ? '/cyfrin-white.png' : '/cyfrin.png'}
              alt="Cyfrin"
              className="h-8 w-8 object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
              Learning Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navItems.map(({ path, label, icon: Icon, external }) =>
              external ? (
                <a
                  key={path}
                  href={path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkBase} ${inactive}`}
                >
                  <Icon size={16} />
                  <span className="hidden lg:block">{label}</span>
                </a>
              ) : (
                <Link
                  key={path}
                  to={path}
                  className={`${linkBase} ${location.pathname === path ? active : inactive}`}
                >
                  <Icon size={16} />
                  <span className="hidden lg:block">{label}</span>
                </Link>
              )
            )}
            <div className="ml-1 border-l border-zinc-200 pl-2 dark:border-white/10">
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="border-t border-zinc-200 py-3 dark:border-white/10 md:hidden">
            <div className="space-y-1">
              {navItems.map(({ path, label, icon: Icon, external }) =>
                external ? (
                  <a
                    key={path}
                    href={path}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`${linkBase} ${inactive} px-3 py-3 text-base`}
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </a>
                ) : (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`${linkBase} px-3 py-3 text-base ${location.pathname === path ? active : inactive}`}
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
