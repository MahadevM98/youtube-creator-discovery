import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white flex flex-col">
            <SEO
                title="Privacy policy"
                description="Learn how Mwebs.io handles your data, including what we collect, how we protect your API keys, and our commitment to privacy."
                url="https://mwebs.io/privacy"
            />

            <Header />

            <main className="flex-grow py-12 bg-slate-50">
                <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">Privacy policy</h1>
                        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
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
