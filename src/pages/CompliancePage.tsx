import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function CompliancePage() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white flex flex-col">
            <SEO
                title="API compliance"
                description="Mwebs.io is fully compliant with Google's YouTube Data API policies. Learn about our data handling and compliance practices."
                url="https://mwebs.io/compliance"
            />

            <Header />

            <main className="flex-grow py-12 bg-slate-50">
                <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">API usage and compliance</h1>
                        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
                            <p>
                                Mwebs.io is fully compliant with Google's YouTube Data API policies.
                            </p>
                            <div>
                                <p className="mb-2 font-medium text-slate-800">Key compliance points:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>We only access publicly available YouTube data</li>
                                    <li>We do not scrape private, restricted, or unauthorized data</li>
                                    <li>We do not store or redistribute YouTube data beyond permitted use</li>
                                    <li>All data access depends on valid user-provided API keys</li>
                                </ul>
                            </div>
                            <p>
                                Our platform serves as an interface and utility layer on top of Google's YouTube API. Any data usage is governed by Google's policies, not by independent data collection.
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
