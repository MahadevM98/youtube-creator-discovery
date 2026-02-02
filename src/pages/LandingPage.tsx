import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowRight, Database, Shield, Zap, Search, Terminal, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LandingPage() {
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white font-sans text-secondary">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-white">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold tracking-tight">Mwebs Discovery</span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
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
                                    className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link to="/login" className="text-sm font-medium text-secondary hover:text-primary transition-colors">
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    >
                                        Request Access
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-secondary"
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
                            className="md:hidden border-t border-border bg-white"
                        >
                            <nav className="flex flex-col p-4 space-y-4 text-sm font-medium text-secondary">
                                <a href="#platform" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Platform</a>
                                <a href="#infrastructure" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Infrastructure</a>
                                <a href="#compliance" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Compliance</a>
                                <Link to="/pricing" className="py-2 hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
                                <hr className="border-border my-2" />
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
                <section className="pt-20 pb-32 overflow-hidden">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <span className="inline-block text-primary font-bold text-xs uppercase tracking-wider mb-4">Live API Tool</span>
                                <h1 className="text-5xl font-bold tracking-tight text-secondary sm:text-6xl mb-6">
                                    Live YouTube Creator Search. <span className="text-primary">Real-time Data.</span>
                                </h1>
                                <p className="text-lg text-muted mb-8 max-w-xl leading-relaxed">
                                    A powerful search tool for influencer analytics. Fetch raw channel data directly from YouTube's API v3 without database limits or stale records.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-secondary px-8 text-sm font-medium text-white shadow transition-colors hover:bg-secondary/90"
                                    >
                                        {user ? "Go to Dashboard" : "Start Searching"}
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-muted">
                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                                    Direct YouTube Data API v3 Integration
                                </div>
                            </div>
                            <div className="relative">
                                {/* Simulated UI Mockup */}
                                <div className="relative z-10 rounded-2xl border border-border bg-white shadow-2xl p-2 transition-transform hover:scale-[1.01] duration-500">
                                    <div className="rounded-xl bg-surface border border-border p-4 h-[400px] overflow-hidden">
                                        {/* Mockup Header */}
                                        <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">
                                                    <Search className="h-4 w-4 text-primary" />
                                                </div>
                                                <div className="bg-white border border-border px-3 py-1.5 rounded text-xs font-mono text-secondary w-48">
                                                    tech, reviewing, vlog
                                                </div>
                                            </div>
                                            <div className="h-8 w-8 rounded-full bg-border"></div>
                                        </div>
                                        {/* Mockup Content */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <div className="h-6 w-32 bg-primary/20 rounded"></div>
                                                <div className="bg-accent px-3 py-1 rounded text-[10px] font-bold uppercase">Export CSV</div>
                                            </div>
                                            <div className="grid grid-cols-1 gap-2 pt-2">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="flex items-center gap-4 bg-white border border-border rounded p-3">
                                                        <div className="h-10 w-10 rounded-full bg-surface shrink-0"></div>
                                                        <div className="flex-1 space-y-2">
                                                            <div className="h-3 w-32 bg-secondary/20 rounded"></div>
                                                            <div className="h-2 w-20 bg-border rounded"></div>
                                                        </div>
                                                        <div className="h-6 w-16 bg-surface rounded"></div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Decorative elements */}
                                <div className="absolute -top-12 -right-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl -z-10"></div>
                                <div className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl -z-10"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-24 bg-white" id="platform">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16">
                            <h2 className="text-3xl font-bold tracking-tight text-secondary">Purpose-Built Tools</h2>
                            <p className="mt-4 text-lg text-muted">Designed for immediate data extraction, not long-term storage.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="group rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-lg">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors">
                                    <Search className="h-6 w-6 text-secondary group-hover:text-primary transition-colors" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-secondary">Advanced Filter Logic</h3>
                                <p className="text-sm leading-relaxed text-muted">
                                    Target channels by Subscriber count, Video count, and Specific Keywords simultaneously. Use standard or deep search modes.
                                </p>
                            </div>

                            <div className="group rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-lg">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors">
                                    <Database className="h-6 w-6 text-secondary group-hover:text-primary transition-colors" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-secondary">One-Click CSV Export</h3>
                                <p className="text-sm leading-relaxed text-muted">
                                    Instantly download your search results to CSV. No complicated master databases—just simple, raw data extraction.
                                </p>
                            </div>

                            <div className="group rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-lg">
                                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors">
                                    <Zap className="h-6 w-6 text-secondary group-hover:text-primary transition-colors" />
                                </div>
                                <h3 className="mb-3 text-lg font-bold text-secondary">Live API Connection</h3>
                                <p className="text-sm leading-relaxed text-muted">
                                    Get the exact current subscriber counts and video metrics. What you see on YouTube is what you get here.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Dark Section - BYOT */}
                <section className="py-24 bg-secondary text-white" id="infrastructure">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <span className="text-primary font-bold text-xs uppercase tracking-wider">Architectural Logic</span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl text-white">Bring Your Own Token (BYOT)</h2>
                        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                            We provide the intelligence layer; you provide the access. Leverage official API quotas to reduce operational costs by up to 90%.
                        </p>

                        <div className="mt-16 grid md:grid-cols-3 gap-12 text-left">
                            <div className="relative">
                                <div className="text-6xl font-bold text-white/5 absolute -top-10 -left-4">01</div>
                                <div className="relative border-t border-white/10 pt-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Credential Provisioning</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Generate your YouTube Data API v3 key through the Google Cloud Console. This ensures data provenance and ownership.
                                    </p>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="text-6xl font-bold text-white/5 absolute -top-10 -left-4">02</div>
                                <div className="relative border-t border-white/10 pt-6">
                                    <h3 className="text-xl font-bold text-white mb-2">Secure Integration</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Input your token into our secure environment. Your credentials are encrypted and used only to authorize your requests.
                                    </p>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="text-6xl font-bold text-white/5 absolute -top-10 -left-4">03</div>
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
                <section className="py-24 bg-surface" id="compliance">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-white border border-border p-12 shadow-sm flex flex-col md:flex-row gap-12 items-start">
                            <div className="md:w-1/3">
                                <div className="h-12 w-12 rounded-xl bg-secondary text-white flex items-center justify-center mb-6">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-secondary mb-4">Governance & Compliance</h2>
                                <p className="text-sm text-muted">
                                    Our platform is built on transparency and strict adherence to API provider frameworks.
                                </p>
                            </div>
                            <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-2">Service Standard</h4>
                                    <p className="text-xs text-muted leading-relaxed">
                                        We provide the software interface layer for API interaction. Service reliability is benchmarked at 99.9% uptime for core discovery functions.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-2">Refund Framework</h4>
                                    <p className="text-xs text-muted leading-relaxed">
                                        Due to the open nature of the BYOT model, refunds are strictly governed by technical non-availability exceeding 24 consecutive hours.
                                    </p>
                                </div>
                                <div className="sm:col-span-2">
                                    <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-2">Legal Disclaimer</h4>
                                    <p className="text-xs text-muted leading-relaxed">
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
                        <div className="rounded-3xl bg-secondary py-16 px-12 text-center text-white overflow-hidden relative">
                            {/* Abstract bg shapes */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Modernize Your Outreach.</h2>
                                <p className="text-slate-400 mb-8">Join forward-thinking marketing teams using the BYOT model for influencer discovery.</p>
                                <div className="flex justify-center gap-4">
                                    <Link
                                        to={user ? "/dashboard" : "/login"}
                                        className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-bold text-white shadow hover:bg-primary/90 transition-colors"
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
                <footer className="border-t border-border bg-white py-12">
                    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div className="col-span-2 md:col-span-1">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex h-6 w-6 items-center justify-center rounded bg-secondary text-white">
                                        <Terminal className="h-3 w-3" />
                                    </div>
                                    <span className="text-sm font-bold text-secondary">Mwebs Discovery</span>
                                </div>
                                <p className="text-xs text-muted leading-relaxed">
                                    Professional infrastructure for influencer discovery and data management. Efficiency by design.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-4">Product</h4>
                                <ul className="space-y-2 text-xs text-muted">
                                    <li><a href="#" className="hover:text-primary">Search Engine</a></li>
                                    <li><a href="#" className="hover:text-primary">API Console</a></li>
                                    <li><a href="#" className="hover:text-primary">Export Tools</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-4">Legal</h4>
                                <ul className="space-y-2 text-xs text-muted">
                                    <li><a href="#" className="hover:text-primary">Terms of Use</a></li>
                                    <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                                    <li><a href="#" className="hover:text-primary">Compliance</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-secondary mb-4">Status</h4>
                                <ul className="space-y-2 text-xs text-muted">
                                    <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500"></div> Systems Operational</li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-12 border-t border-border pt-8 flex justify-between items-center text-xs text-muted">
                            <p>© 2024 Mwebs Systems Inc. All rights reserved.</p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-secondary">Twitter</a>
                                <a href="#" className="hover:text-secondary">LinkedIn</a>
                                <a href="#" className="hover:text-secondary">Github</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
