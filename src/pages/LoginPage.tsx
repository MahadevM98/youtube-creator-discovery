import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import SEO from '../components/SEO';

export default function LoginPage() {
    const navigate = useNavigate();
    const [isSignUp, setIsSignUp] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMessage(null);

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        },
                    },
                });
                if (error) throw error;
                setMessage('Account created! Please check your email to verify your account.');
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                navigate('/dashboard');
            }
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen font-sans">
            <SEO
                title="Login"
                description="Login to Mwebs Discovery to access your dashboard and manage your influencer campaigns."
            />

            {/* Left brand panel — hidden on mobile */}
            <div className="hidden lg:flex lg:w-[45%] bg-slate-900 text-white flex-col justify-between p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500/5 rounded-full translate-y-1/2 -translate-x-1/4" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-sm">M</span>
                        </div>
                        <span className="text-base font-semibold text-white/90">Mwebs Discovery</span>
                    </div>

                    <h2 className="text-4xl font-bold leading-tight tracking-tight mb-4">
                        Find the right<br />creators, faster.
                    </h2>
                    <p className="text-slate-400 text-lg max-w-md leading-relaxed">
                        Search YouTube by niche, filter by subscriber count, and build your creator lists — all in one place.
                    </p>
                </div>

                <p className="relative z-10 text-sm text-slate-500">
                    © {new Date().getFullYear()} Mwebs.io
                </p>
            </div>

            {/* Right form panel */}
            <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12">
                <div className="w-full max-w-sm">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-10">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-sm">
                            <span className="text-white font-bold text-sm">M</span>
                        </div>
                        <span className="text-base font-semibold text-slate-800">Mwebs Discovery</span>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                            {isSignUp ? 'Create your account' : 'Welcome back'}
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            {isSignUp ? 'Get started with Mwebs Discovery' : 'Sign in to your account to continue'}
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleAuth}>
                        {error && (
                            <div className="rounded-lg bg-red-50 p-3.5 border border-red-200 flex items-start gap-3">
                                <AlertCircle className="h-4 w-4 text-red-400 mt-0.5 shrink-0" />
                                <p className="text-sm text-red-600">{error}</p>
                            </div>
                        )}

                        {message && (
                            <div className="rounded-lg bg-green-50 p-3.5 border border-green-200 flex items-start gap-3">
                                <AlertCircle className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                                <p className="text-sm text-green-600">{message}</p>
                            </div>
                        )}

                        <div className="space-y-4">
                            {isSignUp && (
                                <div>
                                    <label htmlFor="full-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                                        Full name
                                    </label>
                                    <input
                                        id="full-name"
                                        name="fullName"
                                        type="text"
                                        autoComplete="name"
                                        required={isSignUp}
                                        maxLength={100}
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                            )}
                            <div>
                                <label htmlFor="email-address" className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Email
                                </label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    maxLength={254}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        required
                                        maxLength={128}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full rounded-lg border border-slate-200 px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-inset rounded-r-lg"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full justify-center rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-orange-600 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                isSignUp ? 'Create account' : 'Sign in'
                            )}
                        </button>

                        <p className="text-center text-sm text-slate-500">
                            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setError(null);
                                    setMessage(null);
                                }}
                                className="font-medium text-orange-600 hover:text-orange-700"
                            >
                                {isSignUp ? 'Sign in' : 'Create one'}
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
