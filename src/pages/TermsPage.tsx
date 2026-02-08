import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function TermsPage() {
    return (
        <div className="min-h-screen font-sans text-foreground bg-white flex flex-col">
            <SEO title="Terms of Service" />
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
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">Terms and Conditions</h1>
                        <div className="space-y-6 text-slate-600 leading-relaxed">
                            <p>
                                By using Mwebs.io, you agree to comply with the following terms and conditions.
                            </p>
                            <p>
                                Mwebs.io is a software platform that provides tools to help users discover and analyze publicly available creator information from YouTube. Our platform operates using Google’s YouTube Data API and strictly follows Google’s API rules, policies, and regulations.
                            </p>
                            <p>
                                We do not own, control, or modify YouTube data. All data shown on the platform is sourced from publicly available information provided by YouTube.
                            </p>
                            <p>
                                Mwebs.io does not guarantee accuracy, completeness, or availability of data, as this depends entirely on Google’s YouTube API services. Any changes, limitations, or suspensions imposed by Google may affect platform functionality.
                            </p>
                            <div>
                                <p className="mb-2 font-medium text-slate-900">Users are required to:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Use their own YouTube API key</li>
                                    <li>Comply with Google’s YouTube API Terms of Service</li>
                                    <li>Use the platform only for lawful purposes</li>
                                </ul>
                            </div>
                            <p>
                                Mwebs.io acts solely as a tool provider. We are not responsible for how users utilize the data or insights generated through the platform.
                            </p>
                        </div>
                   </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
