import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Terminal, Loader2, AlertCircle, User, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
    const navigate = useNavigate();
    const [isSignUp, setIsSignUp] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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
                // Optional: if Supabase is set to auto-confirm, we could try to log in or wait.
                // For now, let's assume verification is needed or user can just login.
                // If session is created immediately (auto-confirm), listener in AuthContext will catch it? 
                // Usually signUp returns session if auto-confirm is on.
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                navigate('/dashboard');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-12 sm:px-6 lg:px-8 font-sans text-secondary">
            <div className="w-full max-w-md space-y-8 bg-white p-10 shadow-sm border border-border rounded-2xl">
                <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-white mb-4">
                        <Terminal className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-secondary">
                        {isSignUp ? 'Create an account' : 'Sign in'}
                    </h2>
                    <p className="mt-2 text-sm text-muted">
                        {isSignUp ? 'Start your journey with Mwebs Discovery' : 'Access the Mwebs Discovery Platform'}
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleAuth}>
                    {error && (
                        <div className="rounded-md bg-red-50 p-4 border border-red-100 flex items-center gap-3">
                            <AlertCircle className="h-5 w-5 text-red-600" />
                            <p className="text-sm font-medium text-red-800">{error}</p>
                        </div>
                    )}

                    {message && (
                        <div className="rounded-md bg-green-50 p-4 border border-green-100 flex items-center gap-3">
                            <AlertCircle className="h-5 w-5 text-green-600" />
                            <p className="text-sm font-medium text-green-800">{message}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {isSignUp && (
                            <div>
                                <label htmlFor="full-name" className="block text-sm font-medium text-secondary mb-1">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <User className="h-5 w-5 text-muted" />
                                    </div>
                                    <input
                                        id="full-name"
                                        name="fullName"
                                        type="text"
                                        autoComplete="name"
                                        required={isSignUp}
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full rounded-lg border border-border pl-10 px-3 py-2 text-secondary placeholder-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm bg-surface/50"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                        )}
                        <div>
                            <label htmlFor="email-address" className="block text-sm font-medium text-secondary mb-1">
                                Email address
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Mail className="h-5 w-5 text-muted" />
                                </div>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-border pl-10 px-3 py-2 text-secondary placeholder-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm bg-surface/50"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-secondary mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Lock className="h-5 w-5 text-muted" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-lg border border-border pl-10 px-3 py-2 text-secondary placeholder-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary sm:text-sm bg-surface/50"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    {!isSignUp && (
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-muted">
                                    Remember me
                                </label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-medium text-primary hover:text-blue-700">
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : null}
                            {loading ? (isSignUp ? 'Creating account...' : 'Signing in...') : (isSignUp ? 'Create account' : 'Sign in')}
                        </button>
                    </div>

                    <div className="text-center text-sm">
                        <span className="text-muted">{isSignUp ? 'Already have an account? ' : "Don't have an account? "}</span>
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError(null);
                                setMessage(null);
                            }}
                            className="font-medium text-primary hover:text-blue-700 focus:outline-none"
                        >
                            {isSignUp ? 'Sign in' : 'Create one now'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
