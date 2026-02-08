import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, Check, Terminal } from 'lucide-react';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, slideDown, buttonClick } from '../lib/animations';
import SEO from '../components/SEO';

export default function LandingPage() {
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
        setIsMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "Mwebs Discovery",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "offers": {
            "@type": "Offer",
            "price": "49.00",
            "priceCurrency": "USD"
        },
        "description": "The #1 YouTube influencer search tool to find niche-relevant creators in minutes.",
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white overflow-x-hidden">
            <SEO
                title="The #1 YouTube Influencer Search Tool - Find Creators Fast"
                description="Mwebs Discovery is the best YouTube influencer search tool for agencies. Find niche-relevant channels, automate research, and streamline outreach in minutes."
                keywords="YouTube influencer search tool, find youtube creators, youtube channel crawler, influencer marketing software, youtube agency tools"
                structuredData={structuredData}
            />
            {/* Header */}
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl"
            >
                <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link to="/" className="flex items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
                        <motion.div
                            whileHover={{ rotate: 10, scale: 1.1 }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-primary"
                        >
                            <Terminal className="h-5 w-5 text-orange-600" />
                        </motion.div>
                        <span className="text-sm font-bold tracking-tight text-slate-900">Mwebs Discovery</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <button onClick={() => scrollToSection('how-it-works')} className="hover:text-orange-600 transition-colors">How it works</button>
                        <button onClick={() => scrollToSection('pricing')} className="hover:text-orange-600 transition-colors">Pricing</button>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-4">
                            {user ? (
                                <Link to="/dashboard">
                                    <motion.button
                                        variants={buttonClick}
                                        whileHover="whileHover"
                                        whileTap="whileTap"
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-orange-700"
                                    >
                                        Dashboard
                                    </motion.button>
                                </Link>
                            ) : (
                                <Link to="/login">
                                    <motion.button
                                        variants={buttonClick}
                                        whileHover="whileHover"
                                        whileTap="whileTap"
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-orange-700"
                                    >
                                        Get Early Access
                                    </motion.button>
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-slate-600"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <AnimatePresence mode='wait'>
                                {isMobileMenuOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                    >
                                        <X className="h-6 w-6" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                    >
                                        <Menu className="h-6 w-6" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            variants={slideDown}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="md:hidden border-t border-slate-200 bg-white absolute w-full left-0 top-16 shadow-lg overflow-hidden z-50"
                        >
                            <div className="p-4 flex flex-col space-y-4 text-sm font-medium text-slate-600">
                                <button onClick={() => scrollToSection('how-it-works')} className="text-left py-2 hover:text-orange-600">How it works</button>
                                <button onClick={() => scrollToSection('pricing')} className="text-left py-2 hover:text-orange-600">Pricing</button>
                                <hr className="border-slate-200" />
                                {user ? (
                                    <Link to="/dashboard">
                                        <motion.button
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full inline-flex h-10 items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white shadow"
                                        >
                                            Dashboard
                                        </motion.button>
                                    </Link>
                                ) : (
                                    <Link to="/login">
                                        <motion.button
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full inline-flex h-10 items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white shadow"
                                        >
                                            Get Early Access
                                        </motion.button>
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>

            <main>
                {/* 1. HERO SECTION */}
                <section className="pt-24 pb-12 md:pb-20 bg-slate-50 overflow-hidden">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="container mx-auto max-w-4xl px-4 text-center"
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6"
                        >
                            The #1 YouTube Influencer Search Tool to Find Creators Fast
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
                        >
                            Mwebs Discovery is the ultimate YouTube influencer search tool for agencies. Stop manually searching and find niche-relevant creators in minutes.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
                            <Link to={user ? "/dashboard" : "/login"}>
                                <motion.button
                                    variants={buttonClick}
                                    whileHover="whileHover"
                                    whileTap="whileTap"
                                    className="inline-flex h-14 items-center justify-center rounded-lg bg-orange-600 px-8 text-lg font-bold text-white shadow-lg transition-colors hover:bg-orange-700"
                                >
                                    Get Early Access
                                </motion.button>
                            </Link>
                            <span className="text-sm text-slate-500 font-medium">Early adopter pricing available</span>
                        </motion.div>

                        {/* Proof */}
                        <motion.div
                            variants={fadeInUp}
                            className="mt-12 pt-8 border-t border-slate-200/60"
                        >
                            <p className="text-sm font-medium text-slate-500">
                                Trusted by agencies to automate their YouTube influencer discovery.
                            </p>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. HOW IT WORKS */}
                <section id="how-it-works" className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto max-w-3xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl font-bold text-slate-900 text-center mb-12 md:mb-16"
                        >
                            How the Search Tool Works
                        </motion.h2>

                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid md:grid-cols-3 gap-12 text-center relative"
                        >
                            {/* Connector Line (Desktop) */}
                            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 -z-10 transform -translate-y-1/2"></div>

                            {[
                                { step: 1, title: "Enter a Niche Keyword", desc: "Type in any keyword (e.g., 'tech review', 'vegan cooking')." },
                                { step: 2, title: "Get YouTube Creators", desc: "Instantly see relevant channels with email data." },
                                { step: 3, title: "Start Outreach", desc: "Export the list and start your influencer campaign." }
                            ].map((item) => (
                                <motion.div
                                    key={item.step}
                                    variants={fadeInUp}
                                    className="relative bg-white md:bg-transparent"
                                >
                                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 border-4 border-white shadow-sm">
                                        {item.step}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                                    <p className="text-slate-600 text-sm">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* 3. WHO IT'S FOR */}
                <section className="py-16 md:py-24 bg-slate-50">
                    <div className="container mx-auto max-w-3xl px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200"
                        >
                            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Who needs this Influencer Tool?</h2>
                            <ul className="space-y-4 max-w-md mx-auto mb-10">
                                {[
                                    "Influencer marketing agencies",
                                    "Freelance influencer marketers",
                                    "Brands running YouTube sponsorship campaigns"
                                ].map((text, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-3 text-lg text-slate-700"
                                    >
                                        <div className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                                            <Check className="h-4 w-4" />
                                        </div>
                                        {text}
                                    </motion.li>
                                ))}
                            </ul>
                            <p className="text-center text-slate-500 text-sm border-t border-slate-100 pt-6">
                                Not built for creators or casual users.<br />This filters the right buyers.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* 5. PRICING */}
                <section id="pricing" className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto max-w-xl px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-slate-900">Simple Pricing</h2>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="rounded-2xl border-2 border-orange-100 bg-white p-6 md:p-8 shadow-xl relative overflow-hidden transition-all"
                        >
                            {/* Badge */}
                            <div className="absolute top-0 right-0 bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-bl-lg">
                                EARLY ACCESS
                            </div>

                            <div className="text-center mb-8">
                                <h3 className="text-lg font-medium text-slate-500 uppercase tracking-wide mb-4">Early Adopter Plan</h3>
                                <div className="flex flex-col items-center justify-center gap-1 mb-2">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-5xl font-bold text-slate-900">$49</span>
                                        <span className="text-lg text-slate-500">for the first month</span>
                                    </div>
                                    <div className="text-base font-medium text-slate-500">
                                        then $99/month
                                    </div>
                                </div>
                                <p className="text-slate-600 text-sm mb-4 mt-4">Cancel anytime • No contracts</p>
                                <p className="text-xs text-orange-600 font-medium">
                                    This special offer is available for early adopters only.
                                </p>
                            </div>

                            <div className="space-y-4 mb-6">
                                <Link to={user ? "/dashboard" : "/login"}>
                                    <motion.button
                                        variants={buttonClick}
                                        whileHover="whileHover"
                                        whileTap="whileTap"
                                        className="flex w-full items-center justify-center rounded-lg bg-orange-600 h-12 text-base font-bold text-white shadow transition-colors hover:bg-orange-700"
                                    >
                                        Get Early Access for $49
                                    </motion.button>
                                </Link>
                            </div>

                            <div className="border-t border-slate-100 pt-6 text-center">
                                <p className="text-xs text-slate-400">
                                    * Includes BYOT (Bring Your Own Token) support for unlimited data access.
                                    <br />
                                    We provide a complete setup guide.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 6. FINAL CTA */}
                <section className="py-16 md:py-24 bg-slate-900 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="container mx-auto max-w-4xl px-4 text-center"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-6">Still manually searching YouTube for creators?</h2>
                        <p className="text-lg md:text-xl text-slate-300 mb-10">
                            Save hours of research and build creator lists in minutes with our influencer search tool.
                        </p>
                        <Link to={user ? "/dashboard" : "/login"}>
                            <motion.button
                                variants={buttonClick}
                                whileHover="whileHover"
                                whileTap="whileTap"
                                className="inline-flex h-14 items-center justify-center rounded-lg bg-orange-600 px-8 text-lg font-bold text-white shadow-lg transition-colors hover:bg-orange-700"
                            >
                                Get Early Access
                            </motion.button>
                        </Link>
                    </motion.div>
                </section>

                <Footer />
            </main>
        </div>
    );
}
