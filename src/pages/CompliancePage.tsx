import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function CompliancePage() {
    return (
        <div className="min-h-screen font-sans text-foreground bg-white flex flex-col">
            <SEO title="Compliance" />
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
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">API Usage and Compliance</h1>
                        <div className="space-y-6 text-slate-600 leading-relaxed">
                            <p>
                                Mwebs.io is fully compliant with Google’s YouTube Data API policies.
                            </p>
                            <div>
                                <p className="mb-2 font-medium text-slate-900">Key compliance points:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>We only access publicly available YouTube data</li>
                                    <li>We do not scrape private, restricted, or unauthorized data</li>
                                    <li>We do not store or redistribute YouTube data beyond permitted use</li>
                                    <li>All data access depends on valid user-provided API keys</li>
                                </ul>
                            </div>
                            <p>
                                Our platform serves as an interface and utility layer on top of Google’s YouTube API. Any data usage is governed by Google’s policies, not by independent data collection.
                            </p>
                            <p>
                                If Google updates or changes its API policies, Mwebs.io will adapt accordingly.
                            </p>
                        </div>
                   </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
