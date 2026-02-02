import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
        <div className="flex min-h-screen items-center justify-center bg-dark-bg text-white px-4 py-12 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute top-0 left-0 right-0 h-[500px] opacity-30 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-deep-violet rounded-full blur-[120px]" />
                <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-cyber-teal rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-md space-y-8 glass-panel p-10 relative z-10">
                <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-deep-violet/20 text-sunset-orange mb-4 border border-deep-violet/30">
                        <Terminal className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">
                        {isSignUp ? 'Create an account' : 'Sign in'}
                    </h2>
                    <p className="mt-2 text-sm text-gray-400">
                        {isSignUp ? 'Start your journey with Mwebs Discovery' : 'Access the Mwebs Discovery Platform'}
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleAuth}>
                    {error && (
                        <div className="rounded-lg bg-red-500/10 p-4 border border-red-500/20 flex items-center gap-3">
                            <AlertCircle className="h-5 w-5 text-red-400" />
                            <p className="text-sm font-medium text-red-200">{error}</p>
                        </div>
                    )}

                    {message && (
                        <div className="rounded-lg bg-green-500/10 p-4 border border-green-500/20 flex items-center gap-3">
                            <AlertCircle className="h-5 w-5 text-green-400" />
                            <p className="text-sm font-medium text-green-200">{message}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {isSignUp && (
                            <div>
                                <label htmlFor="full-name" className="block text-sm font-medium text-gray-300 mb-1">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                        <User className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        id="full-name"
                                        name="fullName"
                                        type="text"
                                        autoComplete="name"
                                        required={isSignUp}
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full rounded-lg border border-white/10 pl-10 px-3 py-2 text-white placeholder-gray-600 focus:border-sunset-orange focus:outline-none focus:ring-1 focus:ring-sunset-orange sm:text-sm bg-black/20"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                        )}
                        <div>
                            <label htmlFor="email-address" className="block text-sm font-medium text-gray-300 mb-1">
                                Email address
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Mail className="h-5 w-5 text-gray-500" />
                                </div>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border border-white/10 pl-10 px-3 py-2 text-white placeholder-gray-600 focus:border-sunset-orange focus:outline-none focus:ring-1 focus:ring-sunset-orange sm:text-sm bg-black/20"
                                    placeholder="name@company.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Lock className="h-5 w-5 text-gray-500" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-lg border border-white/10 pl-10 px-3 py-2 text-white placeholder-gray-600 focus:border-sunset-orange focus:outline-none focus:ring-1 focus:ring-sunset-orange sm:text-sm bg-black/20"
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
                                    className="h-4 w-4 rounded border-white/20 bg-black/20 text-sunset-orange focus:ring-sunset-orange"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                                    Remember me
                                </label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-medium text-sunset-orange hover:text-orange-400">
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center rounded-lg bg-sunset-orange px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(255,83,29,0.4)] focus:outline-none focus:ring-2 focus:ring-sunset-orange focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : null}
                            {loading ? (isSignUp ? 'Creating account...' : 'Signing in...') : (isSignUp ? 'Create account' : 'Sign in')}
                        </button>
                    </div>

                    <div className="text-center text-sm">
                        <span className="text-gray-400">{isSignUp ? 'Already have an account? ' : "Don't have an account? "}</span>
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError(null);
                                setMessage(null);
                            }}
                            className="font-medium text-sunset-orange hover:text-orange-400 focus:outline-none"
                        >
                            {isSignUp ? 'Sign in' : 'Create one now'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
