import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowRight, Database, Shield, Zap, Search, Terminal, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LandingPage() {
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen font-sans text-foreground bg-white">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-primary">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold tracking-tight text-slate-900">Mwebs Discovery</span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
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
                                    <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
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
                            className="md:hidden p-2 text-slate-600"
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
                            className="md:hidden border-t border-slate-200 bg-white"
                        >
                            <nav className="flex flex-col p-4 space-y-4 text-sm font-medium text-slate-600">
                                <a href="#platform" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Platform</a>
                                <a href="#infrastructure" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Infrastructure</a>
                                <a href="#compliance" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Compliance</a>
                                <Link to="/pricing" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
                                <hr className="border-slate-200 my-2" />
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
                <section className="pt-20 pb-32 overflow-hidden relative bg-slate-50">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <span className="inline-block text-primary font-bold text-xs uppercase tracking-wider mb-4 px-2 py-1 bg-orange-100 rounded border border-orange-200">Live API Tool</span>
                                <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl mb-6">
                                    Live YouTube Creator Search. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">Real-time Data.</span>
                                </h1>
                                <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                                    A powerful search tool for influencer analytics. Fetch raw channel data directly from YouTube's API v3 without database limits or stale records.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-white shadow-lg transition-all hover:bg-primary/90 hover:-translate-y-1"
                                    >
                                        {user ? "Go to Dashboard" : "Start Searching"}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <div className="h-2 w-2 rounded-full bg-green-500 shadow-sm animate-pulse"></div>
                                    Direct YouTube Data API v3 Integration
                                </div>
                            </div>
                            <div className="relative perspective-1000">
                                {/* Floating Card Simulation */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="relative z-10 -mt-12 lg:mt-0"
                                >
                                    {/* The "Hovering" Card Element */}
                                    <div className="transform transition-transform hover:-translate-y-2 duration-500 bg-white rounded-2xl p-6 shadow-2xl border border-slate-200">

                                        {/* Floating Search Bar */}
                                        <div className="relative mb-8 transform -translate-y-6 mx-4">
                                            <div className="rounded-full p-2 flex items-center gap-4 border border-slate-200 shadow-lg bg-white">
                                                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center shadow-md">
                                                    <Search className="h-5 w-5 text-white" />
                                                </div>
                                                <div className="flex-1 text-sm text-slate-500 font-medium">tech reviews, gaming setup...</div>
                                                <div className="hidden sm:block px-4 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-600 border border-slate-200 uppercase tracking-wider">
                                                    Search
                                                </div>
                                            </div>
                                        </div>

                                        {/* Mockup Content */}
                                        <div className="space-y-4 px-2">
                                            <div className="flex justify-between items-center mb-4">
                                                <div className="h-4 w-24 bg-slate-100 rounded"></div>
                                                <div className="text-[10px] font-bold uppercase text-primary tracking-widest">Live Results</div>
                                            </div>
                                            <div className="grid grid-cols-1 gap-3">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-xl p-3 hover:bg-slate-100 transition-colors">
                                                        <div className="h-10 w-10 rounded-full bg-slate-200 shrink-0 border border-slate-200"></div>
                                                        <div className="flex-1 space-y-2">
                                                            <div className="h-2 w-32 bg-slate-200 rounded"></div>
                                                            <div className="h-1.5 w-20 bg-slate-100 rounded"></div>
                                                        </div>
                                                        <div className="h-6 w-16 bg-white rounded border border-slate-200"></div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Decorative elements */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-orange-200/50 blur-[100px] -z-10"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 relative bg-white" id="platform">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Purpose-Built Tools</h2>
                            <p className="mt-4 text-lg text-slate-500">Designed for immediate data extraction, not long-term storage.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm group hover:shadow-md transition-all">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 border border-teal-100 group-hover:bg-teal-100 transition-colors">
                                    <Search className="h-6 w-6 text-teal-600" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-slate-900">Advanced Filter Logic</h3>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Target channels by Subscriber count, Video count, and Specific Keywords simultaneously. Use standard or deep search modes.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm group hover:shadow-md transition-all">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 border border-purple-100 group-hover:bg-purple-100 transition-colors">
                                    <Database className="h-6 w-6 text-purple-600" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-slate-900">One-Click CSV Export</h3>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Instantly download your search results to CSV. No complicated master databases—just simple, raw data extraction.
                                </p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm group hover:shadow-md transition-all">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 border border-orange-100 group-hover:bg-orange-100 transition-colors">
                                    <Zap className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-slate-900">Live API Connection</h3>
                                <p className="text-sm leading-relaxed text-slate-600">
                                    Get the exact current subscriber counts and video metrics. What you see on YouTube is what you get here.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Light Section - BYOT */}
                <section className="py-24 bg-slate-50 border-y border-slate-200" id="infrastructure">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <span className="text-primary font-bold text-xs uppercase tracking-wider">Architectural Logic</span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl text-slate-900">Bring Your Own Token (BYOT)</h2>
                        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                            We provide the intelligence layer; you provide the access. Leverage official API quotas to reduce operational costs by up to 90%.
                        </p>

                        <div className="mt-16 grid md:grid-cols-3 gap-12 text-left">
                            <div className="relative group">
                                <div className="text-8xl font-bold text-slate-200 absolute -top-10 -left-6 group-hover:text-slate-300 transition-colors">01</div>
                                <div className="relative border-t border-slate-200 pt-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">Credential Provisioning</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Generate your YouTube Data API v3 key through the Google Cloud Console. This ensures data provenance and ownership.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="text-8xl font-bold text-slate-200 absolute -top-10 -left-6 group-hover:text-slate-300 transition-colors">02</div>
                                <div className="relative border-t border-slate-200 pt-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">Secure Integration</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Input your token into our secure environment. Your credentials are encrypted and used only to authorize your requests.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group">
                                <div className="text-8xl font-bold text-slate-200 absolute -top-10 -left-6 group-hover:text-slate-300 transition-colors">03</div>
                                <div className="relative border-t border-slate-200 pt-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">Discovery Deployment</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        Execute advanced searches and build custom reports. Your only cost is the platform license—never per-record fees.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Governance Section */}
                <section className="py-24 bg-white" id="compliance">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="bg-slate-900 p-12 rounded-3xl flex flex-col md:flex-row gap-12 items-start shadow-2xl">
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
                <section className="py-24 bg-white">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-orange-600 border border-orange-500 py-16 px-12 text-center text-white overflow-hidden relative shadow-xl">
                            {/* Abstract bg shapes */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] transform translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[80px] transform -translate-x-1/2 translate-y-1/2"></div>

                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Modernize Your Outreach.</h2>
                                <p className="text-orange-100 mb-8">Join forward-thinking marketing teams using the BYOT model for influencer discovery.</p>
                                <div className="flex justify-center gap-4">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-sm font-bold text-orange-600 shadow-lg hover:bg-slate-50 transition-colors"
                                    >
                                        {user ? "Go to Dashboard" : "Get Premium Access"}
                                    </Link>
                                    <Link
                                        to="#"
                                        className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-8 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                                    >
                                        Schedule a Demo
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-slate-50 py-12">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="col-span-2 md:col-span-1">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-200 text-slate-700">
                                        <Terminal className="h-3 w-3" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-900">Mwebs Discovery</span>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Professional infrastructure for influencer discovery and data management. Efficiency by design.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Product</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li><a href="#" className="hover:text-primary">Search Engine</a></li>
                                    <li><a href="#" className="hover:text-primary">API Console</a></li>
                                    <li><a href="#" className="hover:text-primary">Export Tools</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Legal</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li><a href="#" className="hover:text-primary">Terms of Use</a></li>
                                    <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                                    <li><a href="#" className="hover:text-primary">Compliance</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Status</h4>
                                <ul className="space-y-2 text-xs text-slate-500">
                                    <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-sm"></div> Systems Operational</li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-12 border-t border-slate-200 pt-8 flex justify-between items-center text-xs text-slate-500">
                            <p>© 2024 Mwebs Systems Inc. All rights reserved.</p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-slate-900">Twitter</a>
                                <a href="#" className="hover:text-slate-900">LinkedIn</a>
                                <a href="#" className="hover:text-slate-900">Github</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
