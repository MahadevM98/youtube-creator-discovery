import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function TermsPage() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white flex flex-col">
            <SEO
                title="Terms of service"
                description="Read the terms and conditions for using Mwebs.io, including API usage policies and user responsibilities."
                url="https://mwebs.io/terms"
            />

            <Header />

            <main className="flex-grow py-12 bg-slate-50">
                <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">Terms and conditions</h1>
                        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
                            <p>
                                By using Mwebs.io, you agree to comply with the following terms and conditions.
                            </p>
                            <p>
                                Mwebs.io is a software platform that provides tools to help users discover and analyze publicly available creator information from YouTube. Our platform operates using Google's YouTube Data API and strictly follows Google's API rules, policies, and regulations.
                            </p>
                            <p>
                                We do not own, control, or modify YouTube data. All data shown on the platform is sourced from publicly available information provided by YouTube.
                            </p>
                            <p>
                                Mwebs.io does not guarantee accuracy, completeness, or availability of data, as this depends entirely on Google's YouTube API services. Any changes, limitations, or suspensions imposed by Google may affect platform functionality.
                            </p>
                            <div>
                                <p className="mb-2 font-medium text-slate-800">Users are required to:</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>Use their own YouTube API key</li>
                                    <li>Comply with Google's YouTube API Terms of Service</li>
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
