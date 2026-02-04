import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PricingPage() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to landing page pricing section
        // We use window.location to ensure the hash works correctly if we are already in the app
        window.location.replace('/#pricing');
    }, [navigate]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
            <p className="text-slate-500">Redirecting to pricing...</p>
        </div>
    );
}
