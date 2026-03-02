import Footer from '../components/Footer';
import Header from '../components/Header';
import PricingSection from '../components/PricingSection';
import SEO from '../components/SEO';

export default function PricingPage() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": "Mwebs Discovery — Early Adopter Plan",
        "description": "The most precise and affordable tool to find YouTube creators. Early adopter pricing starts at $49/month.",
        "offers": {
            "@type": "Offer",
            "price": "49",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2026-12-31"
        }
    };

    return (
        <div className="min-h-screen font-sans text-slate-900 bg-white">
            <SEO
                title="Pricing — Early adopter plan"
                description="Simple, transparent pricing for Mwebs.io. Start at $49/month with no contracts. The most affordable YouTube creator search tool."
                keywords="mwebs pricing, youtube creator tool pricing, modash alternative pricing, influencer marketing tool cost"
                url="https://mwebs.io/pricing"
                structuredData={structuredData}
            />

            <Header />

            <main className="pt-8">
                <PricingSection />
            </main>

            <Footer />
        </div>
    );
}
