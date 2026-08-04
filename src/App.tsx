import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';

// Each demo is a heavy, self-contained bundle (ethers, per-app UI), so we
// load them on demand rather than shipping all four on first paint.
const BlockchainApp = lazy(() => import('./apps/pos-demo/EthereumPoSDemo'));
const CryptoApp = lazy(() => import('./apps/crypto-app/CryptoApp'));
const EcdsaApp = lazy(() => import('./apps/ecdsa-demo/EcdsaApp'));
const BlockchainBasicsApp = lazy(() => import('./apps/blockchain-basics/BlockchainBasicsApp'));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-zinc-400" aria-label="Loading" />
    </div>
  );
}

function AppContent() {
  const location = useLocation();
  
  const getFooterProps = () => {
    switch (location.pathname) {
      case '/blockchain':
        return {
          inspirationUrl: "https://andersbrownworth.com/blockchain/",
          inspirationText: "Inspired by Anders Brownworth's Blockchain Demo"
        };
      case '/ecdsa':
        return {
          inspirationUrl: "https://blslab.xyz/",
          inspirationText: "Inspired by the BLS Labs Demo"
        };
      default:
        return {};
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="min-h-screen">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blockchain" element={<BlockchainApp />} />
            <Route path="/crypto" element={<CryptoApp />} />
            <Route path="/ecdsa" element={<EcdsaApp />} />
            <Route path="/why-blockchain" element={<BlockchainBasicsApp />} />
          </Routes>
        </Suspense>
      </main>
      {location.pathname !== '/crypto' && <Footer {...getFooterProps()} />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
