import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen font-sans text-foreground bg-white flex flex-col">
            <SEO title="Privacy Policy" />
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
                </div>
            </header>

            <main className="flex-grow py-12 bg-slate-50">
                <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                   <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm">
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">Privacy Policy</h1>
                        <div className="space-y-6 text-slate-600 leading-relaxed">
                            <p>
                                At Mwebs.io, your privacy is important to us.
                            </p>
                            <div>
                                <p className="mb-2">We collect only basic information required for platform functionality, such as:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Email address</li>
                                    <li>Account-related details</li>
                                    <li>Essential cookies for authentication and performance</li>
                                </ul>
                            </div>
                            <p>
                                We do not sell, rent, or share user data with third parties.
                            </p>
                            <p>
                                API keys entered by users are handled securely. We take reasonable technical measures to protect and safeguard API keys, but users remain responsible for managing and securing their own keys.
                            </p>
                            <p>
                                We do not collect sensitive personal data, and we do not track users beyond what is necessary to operate the service.
                            </p>
                        </div>
                   </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
