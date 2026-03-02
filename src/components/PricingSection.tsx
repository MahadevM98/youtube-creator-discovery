import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function PricingSection() {
    const { user } = useAuth();

    const features = [
        "Unlimited creator searches",
        "Filter by country, language & niche",
        "Real-time YouTube API data",
        "Export results to CSV",
        "Channel analytics dashboard",
        "Bring your own API key (BYOT)"
    ];

    return (
        <section id="pricing" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto max-w-xl px-4">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900 mb-3">Simple, transparent pricing</h2>
                    <p className="text-slate-500">One plan. Everything you need. Cancel anytime.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 bg-orange-50 text-orange-600 text-xs font-medium px-3 py-1 rounded-bl-lg">
                        Early adopter
                    </div>

                    <div className="text-center mb-8">
                        <p className="text-sm font-medium text-slate-500 mb-4">Early adopter plan</p>
                        <div className="flex flex-col items-center gap-1 mb-2">
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-bold text-slate-900">$49</span>
                                <span className="text-base text-slate-500">first month</span>
                            </div>
                            <p className="text-sm text-slate-400">then $99/month</p>
                        </div>
                        <p className="text-sm text-slate-500 mt-4">Cancel anytime · No contracts</p>
                    </div>

                    <ul className="space-y-3 mb-8">
                        {features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                                <div className="h-5 w-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                                    <Check className="h-3 w-3" />
                                </div>
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <Link to={user ? "/dashboard" : "/login"}>
                        <button className="flex w-full items-center justify-center rounded-lg bg-orange-500 h-12 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600">
                            Get started for $49
                        </button>
                    </Link>

                    <p className="text-center text-xs text-slate-400 mt-4">
                        Includes BYOT support for unlimited data access. We provide a complete setup guide.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
