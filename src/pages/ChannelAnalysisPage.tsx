import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { YouTubeService, type YouTubeChannel } from '../services/youtube';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';
import SEO from '../components/SEO';
import { ChannelDetails } from '../components/ChannelDetails';
import { Search, AlertCircle, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ChannelAnalysisPage() {
    const { user, profile } = useAuth();
    const isActive = profile?.is_active;

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState('');
    const [channel, setChannel] = useState<YouTubeChannel | null>(null);

    const [apiKey, setApiKey] = useState('');
    const [apiKeyMissing, setApiKeyMissing] = useState(false);

    useEffect(() => {
        const fetchApiKey = async () => {
            const { data } = await supabase
                .from('api_keys')
                .select('key_value')
                .eq('user_id', user?.id)
                .single();

            if (data?.key_value) {
                setApiKey(data.key_value);
                setApiKeyMissing(false);
            } else {
                setApiKeyMissing(true);
            }
        };

        if (user) {
            fetchApiKey();
        }
    }, [user]);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        if (!apiKey) {
            setError('Please add your YouTube API Key in settings first.');
            return;
        }

        setLoading(true);
        setError('');
        setChannel(null);

        try {
            const service = new YouTubeService(apiKey);
            const trimmedInput = input.trim();
            let result: YouTubeChannel | null = null;

            // Simple Heuristic for detection
            if (trimmedInput.startsWith('UC') && trimmedInput.length === 24) {
                 // Likely a Channel ID
                 result = await service.getChannelAnalytics(trimmedInput);
            } else if (trimmedInput.startsWith('@')) {
                 // Handle
                 result = await service.getChannelByHandle(trimmedInput);
            } else if (trimmedInput.includes('youtube.com/')) {
                 // URL Parsing
                 if (trimmedInput.includes('/channel/')) {
                     const id = trimmedInput.split('/channel/')[1].split('/')[0];
                     result = await service.getChannelAnalytics(id);
                 } else if (trimmedInput.includes('/@')) {
                     const handle = '@' + trimmedInput.split('/@')[1].split('/')[0];
                     result = await service.getChannelByHandle(handle);
                 } else if (trimmedInput.includes('/c/')) {
                      setError('Custom URLs (/c/) are not directly supported. Please use the Channel ID or Handle (@name).');
                      setLoading(false);
                      return;
                 } else {
                      setError('Please enter a valid Channel ID (starts with UC) or Handle (@name).');
                      setLoading(false);
                      return;
                 }
            } else {
                // Fallback: assume it is a handle if it doesn't look like an ID?
                if (!trimmedInput.includes(' ')) {
                     result = await service.getChannelByHandle(trimmedInput.startsWith('@') ? trimmedInput : '@' + trimmedInput);
                } else {
                    setError('Invalid input. Please enter a Channel ID or Handle.');
                    setLoading(false);
                    return;
                }
            }

            if (result) {
                setChannel(result);
            } else {
                setError('Channel not found. Please check the ID or Handle.');
            }

        } catch (err: unknown) {
             console.error(err);
             setError('Failed to fetch channel analytics.');
        } finally {
            setLoading(false);
        }
    };

    if (!isActive) {
        return (
             <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <SEO title="Channel Lookup" />
                <div className="text-center p-10">
                     <h2 className="text-2xl font-bold">Access Restricted</h2>
                     <p className="text-slate-500">Please activate your account to use this feature.</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8 pb-10"
        >
            <SEO title="Channel Lookup" />

            <motion.div variants={fadeInUp} className="space-y-6">
                 <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Channel Lookup</h2>
                    <p className="text-slate-500 text-sm">Analyze any YouTube channel by ID, Handle, or URL.</p>
                </div>

                {apiKeyMissing && (
                    <div className="rounded-xl bg-orange-50 p-4 border border-orange-200 flex items-start sm:items-center">
                        <AlertCircle className="h-5 w-5 text-orange-600 mr-3 mt-0.5 sm:mt-0" />
                        <div>
                            <h3 className="text-sm font-semibold text-orange-800">Missing API Key</h3>
                            <p className="mt-1 text-sm text-orange-700">
                                You need to set up your YouTube Data API Key in <Link to="/dashboard/settings" className="underline font-medium hover:text-orange-900">Settings</Link> to use this feature.
                            </p>
                        </div>
                    </div>
                )}

                <div className="glass-panel p-6 rounded-xl">
                    <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-4 items-end">
                        <div className="w-full">
                            <label htmlFor="channelInput" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                                Channel ID, Handle, or URL <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                <input
                                    ref={inputRef}
                                    id="channelInput"
                                    type="text"
                                    className="glass-input block w-full rounded-lg py-3 pl-10 pr-10 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base"
                                    placeholder="e.g. @MrBeast, UCX6OQ3DkcsbYNE6H8uQQuVA, or https://youtube.com/@..."
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    required
                                />
                                {input.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setInput('');
                                            inputRef.current?.focus();
                                        }}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 transition-colors"
                                        aria-label="Clear channel input"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading || apiKeyMissing || !input}
                            className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary text-white border border-transparent rounded-lg px-6 py-3 text-sm font-bold shadow-md hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider shrink-0"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                'Analyze Channel'
                            )}
                        </button>
                    </form>
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {loading ? (
                     <motion.div
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="py-12 flex justify-center"
                    >
                         <div className="flex flex-col items-center gap-4">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                            <p className="text-sm font-medium text-slate-500">Fetching channel data...</p>
                        </div>
                    </motion.div>
                ) : error ? (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                    >
                         <div className="rounded-xl bg-red-50 p-4 border border-red-200 text-center">
                            <h3 className="text-sm font-bold text-red-800">Analysis Failed</h3>
                            <p className="text-sm text-red-600 mt-1">{error}</p>
                        </div>
                    </motion.div>
                ) : channel ? (
                    <motion.div
                        key="result"
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="glass-panel rounded-xl overflow-hidden shadow-lg border border-slate-200"
                    >
                        <ChannelDetails channel={channel} isLoading={false} />
                    </motion.div>
                ) : null}
            </AnimatePresence>

        </motion.div>
    );
}
