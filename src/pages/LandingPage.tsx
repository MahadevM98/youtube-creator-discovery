import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Check, X, Search, Globe, Zap, Users } from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';
import SEO from '../components/SEO';
import PricingSection from '../components/PricingSection';

export default function LandingPage() {
    const { user } = useAuth();

    const scrollToSection = (id: string) => {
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

            <Header onScrollTo={scrollToSection} />

            <main>
                {/* Hero */}
                <section className="pt-20 pb-12 md:pt-28 md:pb-20 bg-slate-50">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="container mx-auto max-w-3xl px-4 text-center"
                    >
                        <motion.h1
                            variants={fadeInUp}
                            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-5 leading-tight"
                        >
                            The best way to{' '}
                            <span className="text-orange-500">find YouTube creators</span>
                        </motion.h1>
                        <motion.p
                            variants={fadeInUp}
                            className="text-base md:text-lg text-slate-500 mb-8 max-w-xl mx-auto leading-relaxed"
                        >
                            Stop wasting time on manual searches. Mwebs Discovery is the affordable{' '}
                            <strong className="text-slate-700">Modash alternative</strong> for agencies and brands.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
                            <Link to={user ? "/dashboard" : "/login"}>
                                <button className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-500 px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600">
                                    Get started free
                                </button>
                            </Link>
                            <span className="text-xs text-slate-400">Early adopter pricing available</span>
                        </motion.div>

                        <motion.p
                            variants={fadeInUp}
                            className="mt-10 pt-6 border-t border-slate-200/60 text-sm text-slate-400"
                        >
                            Used by early-stage agencies and marketers to speed up creator research.
                        </motion.p>
                    </motion.div>
                </section>

                {/* How it works */}
                <section id="how-it-works" className="py-16 md:py-20 bg-white">
                    <div className="container mx-auto max-w-3xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-bold text-slate-900 text-center mb-12"
                        >
                            How it works
                        </motion.h2>

                        <div className="grid md:grid-cols-3 gap-10 text-center relative">
                            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-slate-100" />
                            {[
                                { step: 1, title: "Enter a niche", desc: "Type in any keyword or topic." },
                                { step: 2, title: "Get creators", desc: "Instantly see relevant channels." },
                                { step: 3, title: "Build your list", desc: "Export and start outreach." }
                            ].map((item) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: item.step * 0.1 }}
                                    className="relative"
                                >
                                    <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4 border-2 border-white shadow-sm">
                                        {item.step}
                                    </div>
                                    <h3 className="text-base font-semibold text-slate-900 mb-1">{item.title}</h3>
                                    <p className="text-sm text-slate-500">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section id="features" className="py-16 md:py-20 bg-slate-50">
                    <div className="container mx-auto max-w-4xl px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-2xl font-bold text-slate-900 mb-3">Built for modern agencies</h2>
                            <p className="text-slate-500 max-w-lg mx-auto">
                                Everything you need to discover and vet YouTube influencers, quickly and accurately.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-5">
                            {[
                                {
                                    icon: Search,
                                    title: "Advanced search filters",
                                    desc: "Drill down by subscriber count, view counts, and keywords to find creators that match your criteria."
                                },
                                {
                                    icon: Globe,
                                    title: "Location-based discovery",
                                    desc: "Need creators in the UK, US, or Germany? Filter by country to reach the right audience."
                                },
                                {
                                    icon: Zap,
                                    title: "Real-time API data",
                                    desc: "We pull data directly from the YouTube API — no stale databases, always current metrics."
                                },
                                {
                                    icon: Users,
                                    title: "Micro-influencer discovery",
                                    desc: "Find hidden gems with high engagement. Perfect for brands maximizing ROI."
                                }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="bg-white p-5 rounded-xl border border-slate-200"
                                >
                                    <div className="h-9 w-9 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center mb-3">
                                        <feature.icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-base font-semibold text-slate-900 mb-1">{feature.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Who it's for */}
                <section className="py-16 md:py-20 bg-white">
                    <div className="container mx-auto max-w-2xl px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 rounded-2xl p-8 md:p-10 border border-slate-200"
                        >
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Who this is for</h2>
                            <ul className="space-y-3 max-w-sm mx-auto mb-8">
                                {[
                                    "Influencer marketing agencies",
                                    "Freelance influencer marketers",
                                    "Brands running YouTube sponsorships"
                                ].map((text, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-700">
                                        <div className="h-5 w-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                                            <Check className="h-3 w-3" />
                                        </div>
                                        {text}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-center text-sm text-slate-400 border-t border-slate-100 pt-5">
                                Not built for creators or casual users.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Why choose Mwebs */}
                <section className="py-16 md:py-20 bg-slate-50">
                    <div className="container mx-auto max-w-4xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-bold text-slate-900 text-center mb-12"
                        >
                            Why agencies switch from competitors
                        </motion.h2>

                        <div className="grid md:grid-cols-2 gap-5">
                            <motion.div
                                initial={{ opacity: 0, x: -15 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl p-6 border border-slate-200"
                            >
                                <h3 className="text-base font-semibold text-slate-900 mb-4">Other tools (Modash, Tagger, etc.)</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-slate-500">
                                        <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                        <span>Expensive enterprise contracts ($500+/mo)</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-slate-500">
                                        <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                        <span>Complex interfaces with steep learning curves</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-slate-500">
                                        <X className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                        <span>Bloated features you don't actually use</span>
                                    </li>
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 15 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-orange-50 rounded-xl p-6 border border-orange-100 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-bl-lg">
                                    Recommended
                                </div>
                                <h3 className="text-base font-semibold text-slate-900 mb-4">Mwebs Discovery</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                                        <span>Affordable, transparent pricing</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                                        <span>Laser-focused on <strong>finding creators</strong> fast</span>
                                    </li>
                                    <li className="flex items-start gap-3 text-sm text-slate-700">
                                        <Check className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                                        <span>Real-time data directly from YouTube API</span>
                                    </li>
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 md:py-20 bg-white">
                    <div className="container mx-auto max-w-2xl px-4">
                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-bold text-slate-900 text-center mb-10"
                        >
                            Frequently asked questions
                        </motion.h2>

                        <div className="space-y-6">
                            {[
                                {
                                    q: "What is Mwebs Discovery?",
                                    a: "Mwebs Discovery is a search engine designed for finding YouTube creators. It helps agencies and brands filter through millions of channels to find the perfect match for influencer campaigns."
                                },
                                {
                                    q: "How does the search work?",
                                    a: "You enter a niche keyword (like 'tech reviews' or 'vegan cooking'), set filters for subscriber count and location, and our system queries the YouTube API to return relevant, active channels."
                                },
                                {
                                    q: "Is this a free tool?",
                                    a: "We offer a paid subscription for unlimited search and filtering. This model lets us provide high-quality, real-time data without selling your information."
                                },
                                {
                                    q: "Can I cancel anytime?",
                                    a: "Yes. Cancel from your dashboard settings at any time. There are no long-term contracts."
                                }
                            ].map((faq, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="border-b border-slate-100 pb-5"
                                >
                                    <h3 className="text-base font-semibold text-slate-900 mb-2">{faq.q}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing */}
                <PricingSection />

                {/* Final CTA */}
                <section className="py-16 md:py-20 bg-slate-900 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="container mx-auto max-w-2xl px-4 text-center"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Still manually searching YouTube?</h2>
                        <p className="text-slate-400 mb-8">
                            Save hours of research. Build creator lists in minutes.
                        </p>
                        <Link to={user ? "/dashboard" : "/login"}>
                            <button className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-500 px-7 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600">
                                Get started free
                            </button>
                        </Link>
                    </motion.div>
                </section>

                <Footer />
            </main>
        </div>
    );
}
