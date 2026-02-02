import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowRight, Database, Shield, Zap, Search, Terminal, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LandingPage() {
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen font-sans text-foreground">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold tracking-tight text-white">Mwebs Discovery</span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#platform" className="hover:text-primary transition-colors">Platform</a>
                        <a href="#infrastructure" className="hover:text-primary transition-colors">Infrastructure</a>
                        <a href="#compliance" className="hover:text-primary transition-colors">Compliance</a>
                        <Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-4">
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    >
                                        Request Access
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-slate-300"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl"
                        >
                            <nav className="flex flex-col p-4 space-y-4 text-sm font-medium text-slate-300">
                                <a href="#platform" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Platform</a>
                                <a href="#infrastructure" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Infrastructure</a>
                                <a href="#compliance" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Compliance</a>
                                <Link to="/pricing" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
                                <hr className="border-white/10 my-2" />
                                {user ? (
                                    <Link
                                        to="/dashboard"
                                        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link to="/login" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
                                        <Link
                                            to="/login"
                                            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            Request Access
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <main>
                {/* Hero Section */}
                <section className="pt-20 pb-32 overflow-hidden relative">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <span className="inline-block text-primary font-bold text-xs uppercase tracking-wider mb-4 px-2 py-1 bg-primary/10 rounded border border-primary/20">Live API Tool</span>
                                <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                                    Live YouTube Creator Search. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Real-time Data.</span>
                                </h1>
                                <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
                                    A powerful search tool for influencer analytics. Fetch raw channel data directly from YouTube's API v3 without database limits or stale records.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-white shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all hover:bg-primary/90 hover:scale-105"
                                    >
                                        {user ? "Go to Dashboard" : "Start Searching"}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse"></div>
                                    Direct YouTube Data API v3 Integration
                                </div>
                            </div>
                            <div className="relative perspective-1000">
                                {/* Floating Glass Search Bar Simulation */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="relative z-10 -mt-12 lg:mt-0"
                                >
                                    {/* The "Hovering" Glass Element (50px visual lift via shadow and transform) */}
                                    <div className="transform transition-transform hover:-translate-y-2 duration-500 glass-panel rounded-2xl p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-white/20">

                                        {/* Floating Search Bar */}
                                        <div className="relative mb-8 transform -translate-y-6 mx-4">
                                            <div className="glass-panel rounded-full p-2 flex items-center gap-4 border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.2)] bg-white/10 backdrop-blur-2xl">
                                                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                                                    <Search className="h-5 w-5 text-white" />
                                                </div>
                                                <div className="flex-1 text-sm text-white/80 font-medium">tech reviews, gaming setup...</div>
                                                <div className="hidden sm:block px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-white border border-white/10 uppercase tracking-wider">
                                                    Search
                                                </div>
                                            </div>
                                        </div>

                                        {/* Mockup Content */}
                                        <div className="space-y-4 px-2">
                                            <div className="flex justify-between items-center mb-4">
                                                <div className="h-4 w-24 bg-white/10 rounded"></div>
                                                <div className="text-[10px] font-bold uppercase text-primary tracking-widest">Live Results</div>
                                            </div>
                                            <div className="grid grid-cols-1 gap-3">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 shrink-0 border border-white/10"></div>
                                                        <div className="flex-1 space-y-2">
                                                            <div className="h-2 w-32 bg-white/20 rounded"></div>
                                                            <div className="h-1.5 w-20 bg-white/10 rounded"></div>
                                                        </div>
                                                        <div className="h-6 w-16 bg-white/5 rounded border border-white/5"></div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Decorative elements */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/20 blur-[100px] -z-10"></div>
                                <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-purple-600/20 blur-[80px] -z-10"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 relative" id="platform">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Purpose-Built Tools</h2>
                            <p className="mt-4 text-lg text-slate-400">Designed for immediate data extraction, not long-term storage.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="glass-panel p-8 rounded-2xl group hover:bg-white/10 transition-colors">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyber-teal/20 border border-cyber-teal/30 group-hover:bg-cyber-teal/30 transition-colors">
                                    <Search className="h-6 w-6 text-cyber-teal" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-white">Advanced Filter Logic</h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Target channels by Subscriber count, Video count, and Specific Keywords simultaneously. Use standard or deep search modes.
                                </p>
                            </div>

                            <div className="glass-panel p-8 rounded-2xl group hover:bg-white/10 transition-colors">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 border border-purple-500/30 group-hover:bg-purple-500/30 transition-colors">
                                    <Database className="h-6 w-6 text-purple-400" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-white">One-Click CSV Export</h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Instantly download your search results to CSV. No complicated master databases—just simple, raw data extraction.
                                </p>
                            </div>

                            <div className="glass-panel p-8 rounded-2xl group hover:bg-white/10 transition-colors">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 border border-primary/30 group-hover:bg-primary/30 transition-colors">
                                    <Zap className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-white">Live API Connection</h3>
                                <p className="text-sm leading-relaxed text-slate-400">
                                    Get the exact current subscriber counts and video metrics. What you see on YouTube is what you get here.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Dark Section - BYOT */}
                <section className="py-24 bg-black/20 backdrop-blur-sm border-y border-white/5" id="infrastructure">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <span className="text-primary font-bold text-xs uppercase tracking-wider">Architectural Logic</span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl text-white">Bring Your Own Token (BYOT)</h2>
                        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                            We provide the intelligence layer; you provide the access. Leverage official API quotas to reduce operational costs by up to 90%.
                        </p>

                        <div className="mt-16 grid md:grid-cols-3 gap-12 text-left">
                            <div className="relative group">
                                <div className="text-8xl font-bold text-white/5 absolute -top-10 -left-6 group-hover:text-white/10 transition-colors">01</div>
                                <div className="relative border-t border-white/10 pt-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Credential Provisioning</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Generate your YouTube Data API v3 key through the Google Cloud Console. This ensures data provenance and ownership.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="text-8xl font-bold text-white/5 absolute -top-10 -left-6 group-hover:text-white/10 transition-colors">02</div>
                                <div className="relative border-t border-white/10 pt-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Secure Integration</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Input your token into our secure environment. Your credentials are encrypted and used only to authorize your requests.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="text-8xl font-bold text-white/5 absolute -top-10 -left-6 group-hover:text-white/10 transition-colors">03</div>
                                <div className="relative border-t border-white/10 pt-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Discovery Deployment</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Execute advanced searches and build custom reports. Your only cost is the platform license—never per-record fees.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Governance Section */}
                <section className="py-24" id="compliance">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="glass-panel p-12 rounded-3xl flex flex-col md:flex-row gap-12 items-start">
                            <div className="md:w-1/3">
                                <div className="h-12 w-12 rounded-xl bg-white/10 text-white flex items-center justify-center mb-6 border border-white/10">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-4">Governance & Compliance</h2>
                                <p className="text-sm text-slate-400">
                                    Our platform is built on transparency and strict adherence to API provider frameworks.
                                </p>
                            </div>
                            <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-2">Service Standard</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        We provide the software interface layer for API interaction. Service reliability is benchmarked at 99.9% uptime for core discovery functions.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-2">Refund Framework</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Due to the open nature of the BYOT model, refunds are strictly governed by technical non-availability exceeding 24 consecutive hours.
                                    </p>
                                </div>
                                <div className="sm:col-span-2">
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-2">Legal Disclaimer</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        This platform interfaces with third-party APIs. Users are responsible for maintaining their own provider keys and adhering to the respective Terms of Service. Mwebs is an independent software vendor.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-gradient-to-br from-deep-violet to-black border border-white/10 py-16 px-12 text-center text-white overflow-hidden relative shadow-2xl">
                            {/* Abstract bg shapes */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] transform translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-teal/20 rounded-full blur-[80px] transform -translate-x-1/2 translate-y-1/2"></div>

                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Modernize Your Outreach.</h2>
                                <p className="text-slate-400 mb-8">Join forward-thinking marketing teams using the BYOT model for influencer discovery.</p>
                                <div className="flex justify-center gap-4">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-white shadow-lg hover:bg-primary/90 transition-colors"
                                    >
                                        {user ? "Go to Dashboard" : "Get Premium Access"}
                                    </Link>
                                    <Link
                                        to="#"
                                        className="inline-flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                                    >
                                        Schedule a Demo
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-white/5 bg-black/40 backdrop-blur-md py-12">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="col-span-2 md:col-span-1">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex h-6 w-6 items-center justify-center rounded bg-white/10 text-white">
                                        <Terminal className="h-3 w-3" />
                                    </div>
                                    <span className="text-sm font-bold text-white">Mwebs Discovery</span>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Professional infrastructure for influencer discovery and data management. Efficiency by design.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-4">Product</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li><a href="#" className="hover:text-primary">Search Engine</a></li>
                                    <li><a href="#" className="hover:text-primary">API Console</a></li>
                                    <li><a href="#" className="hover:text-primary">Export Tools</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-4">Legal</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li><a href="#" className="hover:text-primary">Terms of Use</a></li>
                                    <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                                    <li><a href="#" className="hover:text-primary">Compliance</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 mb-4">Status</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div> Systems Operational</li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-12 border-t border-white/5 pt-8 flex justify-between items-center text-xs text-slate-600">
                            <p>© 2024 Mwebs Systems Inc. All rights reserved.</p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-white">Twitter</a>
                                <a href="#" className="hover:text-white">LinkedIn</a>
                                <a href="#" className="hover:text-white">Github</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
