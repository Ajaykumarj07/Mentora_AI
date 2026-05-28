import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

const Navbar = ({ isDashboard = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-base to-secondary-base flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] transition-all duration-300">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-text-primary">
                Mentora<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-base to-accent-base">AI</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          {!isDashboard && (
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6 text-sm font-medium text-text-secondary">
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
                <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              </div>
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-5">
                  Get Started
                </Link>
              </div>
            </div>
          )}

          {isDashboard && (
            <div className="flex items-center gap-4">
              <div className="text-sm text-text-secondary hidden sm:block">Welcome, Explorer</div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary-base to-accent-base p-0.5">
                <div className="w-full h-full bg-surface rounded-full flex items-center justify-center border border-border">
                  <span className="text-xs font-bold">ME</span>
                </div>
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          {!isDashboard && (
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-text-secondary hover:text-white"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && !isDashboard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-border"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              <a href="#features" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-white">Features</a>
              <a href="#how-it-works" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-white">How it works</a>
              <a href="#pricing" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-white">Pricing</a>
              <div className="border-t border-border pt-4 flex flex-col gap-3">
                <Link to="/login" className="block px-3 py-2 text-base font-medium text-text-secondary hover:text-white">
                  Log in
                </Link>
                <Link to="/register" className="btn-primary text-center">
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
