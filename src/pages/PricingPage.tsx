import Footer from '../components/Footer';
import Header from '../components/Header';
import PricingSection from '../components/PricingSection';
import SEO from '../components/SEO';

export default function PricingPage() {
    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
             <SEO
                title="Pricing - Early Adopter Plan"
                description="Simple, transparent pricing for Mwebs Discovery. Get early access to the most efficient YouTube creator search tool."
                url="https://mwebsdiscovery.com/pricing"
            />

            <Header />

            <main className="pt-10">
                <PricingSection />
            </main>

            <Footer />
        </div>
    );
}
