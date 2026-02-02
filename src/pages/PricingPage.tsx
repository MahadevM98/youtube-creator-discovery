
import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Terminal, ArrowRight } from 'lucide-react';

export default function PricingPage() {
    return (
        <div className="min-h-screen font-sans text-white">
            {/* Header - Styled to match Landing Page */}
            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0E14]/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                                <Terminal className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold tracking-tight text-white">Mwebs Discovery</span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">
                            Sign In
                        </Link>
                    </div>
                </div>
            </header>

            <main className="py-24 relative overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                     <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-violet-900/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow"></div>
                     <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-teal-900/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-4">
                            Simple, Transparent Pricing
                        </h1>
                        <p className="text-lg text-slate-400">
                            Professional tools for serious data discovery. No hidden fees.
                        </p>
                    </div>

                    <div className="max-w-lg mx-auto rounded-3xl border border-white/10 glass-panel overflow-hidden shadow-2xl shadow-primary/5">
                        <div className="p-8 sm:p-10 bg-primary/10 text-white text-center border-b border-white/10">
                            <h2 className="text-xl font-bold uppercase tracking-wider text-primary">Professional</h2>
                            <div className="mt-4 flex flex-col items-center justify-center">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-bold tracking-tight">$49</span>
                                    <span className="text-sm font-medium text-slate-400">/ 1st Mo</span>
                                </div>
                                <div className="text-sm font-medium text-slate-400 mt-1">then $99/mo</div>
                            </div>
                            <p className="mt-4 text-sm text-slate-300">
                                Full access to the Mwebs API Search Tool.
                            </p>
                        </div>
                        <div className="p-8 sm:p-10">
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-300"><strong>Unlimited</strong> Advanced Keyword Searches</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-300"><strong>Direct CSV Export</strong> (No Database Storage)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-300"><strong>Live YouTube API v3 Data</strong></span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-300"><strong>Bring Your Own Token</strong> (BYOT) support</span>
                                </li>
                            </ul>

                            <div className="mt-8 rounded-xl bg-yellow-500/10 p-4 border border-yellow-500/20 flex gap-3 items-start">
                                <AlertTriangle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wide">Manual Payment Only</h4>
                                    <p className="text-xs text-yellow-200/80 mt-1 leading-relaxed">
                                        We are currently accepting manual payments. Automatic billing integration is coming soon. Please login to complete the payment form.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    to="/login"
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:scale-[1.02]"
                                >
                                    Login to Subscribe
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <p className="mt-4 text-center text-xs text-slate-500">
                                    Existing user? <Link to="/login" className="text-primary hover:underline hover:text-white transition-colors">Log in</Link> to manage your account.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
