
import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Terminal, ArrowRight } from 'lucide-react';

export default function PricingPage() {
    return (
        <div className="min-h-screen font-sans text-foreground bg-white">
            {/* Header - Reused basic structure for consistency */}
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
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                            Sign In
                        </Link>
                    </div>
                </div>
            </header>

            <main className="py-24 bg-slate-50">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-4">
                            Simple, Transparent Pricing
                        </h1>
                        <p className="text-lg text-slate-600">
                            Professional tools for serious data discovery. No hidden fees.
                        </p>
                    </div>

                    <div className="max-w-lg mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
                        <div className="p-8 sm:p-10 bg-slate-50 text-center border-b border-slate-200">
                            <h2 className="text-xl font-bold uppercase tracking-wider text-primary">Professional</h2>
                            <div className="mt-4 flex flex-col items-center justify-center">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-bold tracking-tight text-slate-900">$49</span>
                                    <span className="text-sm font-medium text-slate-500">/ 1st Mo</span>
                                </div>
                                <div className="text-sm font-medium text-slate-500 mt-1">then $99/mo</div>
                            </div>
                            <p className="mt-4 text-sm text-slate-500">
                                Full access to the Mwebs API Search Tool.
                            </p>
                        </div>
                        <div className="p-8 sm:p-10">
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-600"><strong>Unlimited</strong> Advanced Keyword Searches</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-600"><strong>Direct CSV Export</strong> (No Database Storage)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-600"><strong>Live YouTube API v3 Data</strong></span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm text-slate-600"><strong>Bring Your Own Token</strong> (BYOT) support</span>
                                </li>
                            </ul>

                            <div className="mt-8 rounded-xl bg-yellow-50 p-4 border border-yellow-200 flex gap-3 items-start">
                                <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-yellow-800 uppercase tracking-wide">Manual Payment Only</h4>
                                    <p className="text-xs text-yellow-700 mt-1 leading-relaxed">
                                        We are currently accepting manual payments. Automatic billing integration is coming soon. Please login to complete the payment form.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    to="/login"
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-bold text-white shadow hover:bg-primary/90 transition-colors"
                                >
                                    Login to Subscribe
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <p className="mt-4 text-center text-xs text-slate-500">
                                    Existing user? <Link to="/login" className="text-primary hover:underline">Log in</Link> to manage your account.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
