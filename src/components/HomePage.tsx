import { Link } from 'react-router-dom';
import { Blocks, Coins, Key, ArrowRight, AlertCircle, type LucideIcon } from 'lucide-react';

interface AppCard {
  title: string;
  description: string;
  path: string;
  icon: LucideIcon;
  /** Tailwind text-color class for the icon accent. */
  accent: string;
}

const apps: AppCard[] = [
  {
    title: 'ECDSA Signatures',
    description: 'Understand cryptographic signatures, key generation, and verification.',
    path: '/ecdsa',
    icon: Key,
    accent: 'text-violet-500 dark:text-violet-400',
  },
  {
    title: 'Proof of Stake Demo',
    description: 'Explore blockchain fundamentals, hashing, blocks, and proof-of-stake consensus.',
    path: '/blockchain',
    icon: Blocks,
    accent: 'text-sky-500 dark:text-sky-400',
  },
  {
    title: 'Crypto Demo',
    description: 'Explore cryptocurrency wallets, DEX trading, NFTs, and staking.',
    path: '/crypto',
    icon: Coins,
    accent: 'text-emerald-500 dark:text-emerald-400',
  },
  {
    title: 'Why Blockchain',
    description: 'Experience real-world problems with traditional finance that blockchain solves.',
    path: '/why-blockchain',
    icon: AlertCircle,
    accent: 'text-rose-500 dark:text-rose-400',
  },
];

const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-zinc-500 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
          Cyfrin Updraft
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Learning Hub
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Interactive demonstrations to learn blockchain technology, cryptography,
          and decentralized finance.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((app) => (
          <Link
            key={app.path}
            to={app.path}
            className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-900/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/5">
              <app.icon size={22} className={app.accent} strokeWidth={2} />
            </div>

            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {app.title}
            </h3>

            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {app.description}
            </p>

            <div className="mt-5 inline-flex items-center text-sm font-medium text-zinc-900 dark:text-white">
              <span>Open</span>
              <ArrowRight
                size={16}
                className="ml-1.5 transition-transform group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
