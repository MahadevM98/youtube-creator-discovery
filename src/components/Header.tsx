import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
    onScrollTo?: (id: string) => void;
}

export default function Header({ onScrollTo }: HeaderProps) {
    const { user } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNav = (id: string) => {
        setMobileOpen(false);
        if (onScrollTo) {
            onScrollTo(id);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center gap-2.5" onClick={() => window.scrollTo(0, 0)}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-sm">
                        <span className="text-white font-bold text-sm">M</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-800">Mwebs Discovery</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
                    {onScrollTo ? (
                        <>
                            <button onClick={() => handleNav('how-it-works')} className="hover:text-slate-800 transition-colors">How it works</button>
                            <button onClick={() => handleNav('features')} className="hover:text-slate-800 transition-colors">Features</button>
                            <button onClick={() => handleNav('pricing')} className="hover:text-slate-800 transition-colors">Pricing</button>
                        </>
                    ) : (
                        <>
                            <Link to="/#how-it-works" className="hover:text-slate-800 transition-colors">How it works</Link>
                            <Link to="/pricing" className="hover:text-slate-800 transition-colors">Pricing</Link>
                        </>
                    )}
                    <Link to="/blog" className="hover:text-slate-800 transition-colors">Blog</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <Link to={user ? "/dashboard" : "/login"} className="hidden md:block">
                        <button className="inline-flex h-9 items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-orange-600">
                            {user ? "Dashboard" : "Get started"}
                        </button>
                    </Link>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden p-2 text-slate-500 hover:text-slate-700"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    >
                        <AnimatePresence mode="wait">
                            {mobileOpen ? (
                                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                    <X className="h-5 w-5" />
                                </motion.div>
                            ) : (
                                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                    <Menu className="h-5 w-5" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-slate-100 bg-white overflow-hidden"
                    >
                        <div className="p-4 flex flex-col space-y-1 text-sm font-medium text-slate-600">
                            {onScrollTo ? (
                                <>
                                    <button onClick={() => handleNav('how-it-works')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50">How it works</button>
                                    <button onClick={() => handleNav('features')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50">Features</button>
                                    <button onClick={() => handleNav('pricing')} className="text-left py-2.5 px-3 rounded-lg hover:bg-slate-50">Pricing</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-slate-50">Home</Link>
                                    <Link to="/pricing" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-slate-50">Pricing</Link>
                                </>
                            )}
                            <Link to="/blog" onClick={() => setMobileOpen(false)} className="py-2.5 px-3 rounded-lg hover:bg-slate-50">Blog</Link>
                            <div className="pt-2 mt-2 border-t border-slate-100">
                                <Link to={user ? "/dashboard" : "/login"} onClick={() => setMobileOpen(false)}>
                                    <button className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-orange-500 px-4 text-sm font-medium text-white shadow-sm hover:bg-orange-600">
                                        {user ? "Dashboard" : "Get started"}
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
