import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-primary">
                        <Terminal className="h-5 w-5 text-orange-600" />
                    </div>
                    <span className="text-sm font-bold tracking-tight text-slate-900">Mwebs Discovery</span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link to={user ? "/dashboard" : "/login"}>
                        <button className="inline-flex h-9 items-center justify-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-orange-700">
                            {user ? "Dashboard" : "Get Early Access"}
                        </button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
