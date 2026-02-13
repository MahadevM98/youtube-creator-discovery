import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, Check, Terminal, Search, Globe, Zap, Users } from 'lucide-react';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, slideDown, buttonClick } from '../lib/animations';
import SEO from '../components/SEO';
import PricingSection from '../components/PricingSection';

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
        "@graph": [
            {
                "@type": "WebSite",
                "name": "Mwebs.io",
                "url": "https://mwebs.io",
                "description": "The best way to find YouTube creators.",
                "publisher": {
                    "@type": "Organization",
                    "name": "Mwebs.io",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://mwebs.io/vite.svg"
                    }
                }
            },
            {
                "@type": "SoftwareApplication",
                "name": "Mwebs.io",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Web",
                "offers": {
                    "@type": "Offer",
                    "price": "49",
                    "priceCurrency": "USD",
                    "availability": "https://schema.org/InStock"
                },
                "description": "Mwebs.io helps influencer marketers and agencies find niche-relevant YouTube creators in minutes. Automate your creator research and outreach.",
                "mainEntity": {
                    "@type": "FAQPage",
                    "mainEntity": [
                        {
                            "@type": "Question",
                            "name": "How does Mwebs help me find YouTube creators?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Mwebs.io uses advanced filters to search millions of YouTube channels. You can filter by niche keywords, subscriber count, country, and engagement metrics to find the perfect influencers for your brand."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "Is this a good Modash alternative?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Yes, Mwebs.io is designed as an affordable Modash alternative. We provide high-precision data directly from the YouTube API without the enterprise price tag."
                            }
                        },
                        {
                            "@type": "Question",
                            "name": "Can I search for creators by location?",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "Absolutely. You can filter creators by country to ensure your influencer marketing campaigns target the right geographic audience."
                            }
                        }
                    ]
                }
            }
        ]
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white overflow-x-hidden">
            <SEO
                title="Find YouTube Creators | Best Modash Alternative 2026"
                description="The most precise tool to find YouTube creators in 2026. Mwebs.io is the affordable Modash alternative for agencies and brands. Search by niche, engagement, and more."
                keywords="find youtube creators, youtube influencer search, modash alternative, youtube creator discovery, influencer marketing tools 2026, find micro influencers, youtube api search, creator database, influencer marketing platform, youtube channel search"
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
                        <button onClick={() => scrollToSection('features')} className="hover:text-orange-600 transition-colors">Features</button>
                        <button onClick={() => scrollToSection('pricing')} className="hover:text-orange-600 transition-colors">Pricing</button>
                        <Link to="/blog" className="hover:text-orange-600 transition-colors">Blog</Link>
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
                                <button onClick={() => scrollToSection('features')} className="text-left py-2 hover:text-orange-600">Features</button>
                                <button onClick={() => scrollToSection('pricing')} className="text-left py-2 hover:text-orange-600">Pricing</button>
                                <Link to="/blog" className="text-left py-2 hover:text-orange-600">Blog</Link>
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
                            The Best Way to <span className="text-orange-600">Find YouTube Creators</span> in 2026
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
                        >
                            Stop wasting time on manual searches. Mwebs Discovery is the high-precision, affordable <strong>Modash alternative</strong> for agencies and brands.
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
                                Used by early-stage agencies and marketers to speed up creator research.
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
                            How it works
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
                                { step: 1, title: "Enter a niche", desc: "Type in any keyword or topic." },
                                { step: 2, title: "Get creators", desc: "Instantly see relevant channels." },
                                { step: 3, title: "Outreach", desc: "Use the list for your campaign." }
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

                {/* FEATURES SECTION (New) */}
                <section id="features" className="py-16 md:py-24 bg-slate-50">
                    <div className="container mx-auto max-w-5xl px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Powerful Features for Modern Agencies</h2>
                            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                                Everything you need to discover and vet YouTube influencers, faster and more accurately.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                {
                                    icon: Search,
                                    title: "Advanced Search Filters",
                                    desc: "Drill down by subscriber count, view counts, and specific keywords to find creators that match your exact criteria. No more sifting through irrelevant channels."
                                },
                                {
                                    icon: Globe,
                                    title: "Location-Based Discovery",
                                    desc: "Need creators in the UK, US, or Germany? Filter by country to ensure your influencer marketing budget reaches the right audience."
                                },
                                {
                                    icon: Zap,
                                    title: "Real-Time API Data",
                                    desc: "We don't use stale databases. Our tool pulls data directly from the YouTube API, ensuring you see the most current subscriber and view metrics."
                                },
                                {
                                    icon: Users,
                                    title: "Micro-Influencer Discovery",
                                    desc: "Find hidden gems with high engagement. Perfect for brands looking to maximize ROI with micro-influencers."
                                }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
                                >
                                    <div className="h-10 w-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                                    <p className="text-slate-600">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. WHO IT'S FOR */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto max-w-3xl px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-slate-50 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200"
                        >
                            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Who this is for</h2>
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

                {/* 4. WHY CHOOSE MWEBS (Comparison) */}
                <section className="py-16 md:py-24 bg-slate-50">
                    <div className="container mx-auto max-w-5xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-bold text-slate-900 text-center mb-16"
                        >
                            Why Agencies Switch from Competitors
                        </motion.h2>

                        <div className="grid md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-2xl p-8 border border-slate-200"
                            >
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Other Tools (e.g., Modash, Tagger)</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3 text-slate-600">
                                        <X className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                        <span>Expensive enterprise contracts ($500+/mo)</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-600">
                                        <X className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                        <span>Complex interfaces with steep learning curves</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-600">
                                        <X className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                        <span>Often include bloated features you don't use</span>
                                    </li>
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-orange-50 rounded-2xl p-8 border border-orange-100 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    RECOMMENDED
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">Mwebs Discovery</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3 text-slate-700">
                                        <Check className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                                        <span>Affordable, transparent pricing</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-700">
                                        <Check className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                                        <span>Laser-focused on <strong>finding creators</strong> fast</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-slate-700">
                                        <Check className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                                        <span>Real-time data directly from YouTube API</span>
                                    </li>
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FAQ SECTION (New) */}
                <section className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto max-w-3xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-bold text-slate-900 text-center mb-12"
                        >
                            Frequently Asked Questions
                        </motion.h2>

                        <div className="space-y-8">
                            {[
                                {
                                    q: "What is Mwebs Discovery?",
                                    a: "Mwebs Discovery is a search engine designed specifically for finding YouTube creators. It helps agencies and brands filter through millions of channels to find the perfect match for their influencer marketing campaigns."
                                },
                                {
                                    q: "How does the search work?",
                                    a: "You enter a niche keyword (like 'tech reviews' or 'vegan cooking'), set filters for subscriber count and location, and our system queries the YouTube API to return relevant, active channels."
                                },
                                {
                                    q: "Is this a free tool?",
                                    a: "We offer a paid subscription that gives you unlimited access to search and filtering. This sustainable model allows us to provide high-quality, real-time data without selling your information."
                                },
                                {
                                    q: "Can I cancel anytime?",
                                    a: "Yes, you can cancel your subscription at any time from your dashboard settings. There are no long-term contracts."
                                }
                            ].map((faq, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border-b border-slate-100 pb-6"
                                >
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{faq.q}</h3>
                                    <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. PRICING */}
                <PricingSection />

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
                            Save hours of research and build creator lists in minutes.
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
