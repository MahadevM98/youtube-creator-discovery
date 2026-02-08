import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { buttonClick } from '../lib/animations';
import { useAuth } from '../contexts/AuthContext';

export default function PricingSection() {
    const { user } = useAuth();

    return (
        <section id="pricing" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto max-w-xl px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900">Pricing</h2>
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
    );
}
