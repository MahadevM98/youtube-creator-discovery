import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { YouTubeService, type YouTubeChannel } from '../services/youtube';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';
import SEO from '../components/SEO';
import { ChannelDetails } from '../components/ChannelDetails';
import { Search, AlertCircle, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

export default function ChannelAnalysisPage() {
    const { user, profile } = useAuth();
    const inputRef = useRef<HTMLInputElement>(null);
    const isActive = profile?.is_active;

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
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
            setError('Add your YouTube API key in Settings first.');
            return;
        }

        setLoading(true);
        setError('');
        setChannel(null);

        try {
            const service = new YouTubeService(apiKey);
            const trimmedInput = input.trim();
            let result: YouTubeChannel | null = null;

            if (trimmedInput.startsWith('UC') && trimmedInput.length === 24) {
                result = await service.getChannelAnalytics(trimmedInput);
            } else if (trimmedInput.startsWith('@')) {
                result = await service.getChannelByHandle(trimmedInput);
            } else if (trimmedInput.includes('youtube.com/')) {
                if (trimmedInput.includes('/channel/')) {
                    const id = trimmedInput.split('/channel/')[1].split('/')[0];
                    result = await service.getChannelAnalytics(id);
                } else if (trimmedInput.includes('/@')) {
                    const handle = '@' + trimmedInput.split('/@')[1].split('/')[0];
                    result = await service.getChannelByHandle(handle);
                } else if (trimmedInput.includes('/c/')) {
                    setError('Custom URLs (/c/) aren\'t directly supported. Try the channel ID or handle (@name) instead.');
                    setLoading(false);
                    return;
                } else {
                    setError('Please enter a valid channel ID (starts with UC) or handle (@name).');
                    setLoading(false);
                    return;
                }
            } else {
                if (!trimmedInput.includes(' ')) {
                    result = await service.getChannelByHandle(trimmedInput.startsWith('@') ? trimmedInput : '@' + trimmedInput);
                } else {
                    setError('Enter a channel ID, handle, or URL to look up.');
                    setLoading(false);
                    return;
                }
            }

            if (result) {
                setChannel(result);

                if (user?.id) {
                    supabase.from('channel_history').insert({
                        user_id: user.id,
                        channel_id: result.id,
                        channel_title: result.title,
                        subscriber_count: result.statistics?.subscriberCount ? parseInt(result.statistics.subscriberCount) : null,
                        video_count: result.statistics?.videoCount ? parseInt(result.statistics.videoCount) : null,
                        view_count: result.statistics?.viewCount ? parseInt(result.statistics.viewCount) : null
                    }).then(({ error }) => {
                        if (error) console.error('Failed to save channel history:', error);
                    });
                }
            } else {
                setError('Channel not found. Double-check the ID or handle and try again.');
            }

        } catch (err: unknown) {
            console.error(err);
            setError('Something went wrong while fetching channel data.');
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
                <div className="text-center py-16">
                    <h2 className="text-xl font-bold text-slate-900">Activate your account</h2>
                    <p className="text-slate-500 text-sm mt-2">You need an active subscription to use Channel Lookup.</p>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6 pb-10"
        >
            <SEO title="Channel Lookup" />

            <motion.div variants={fadeInUp} className="space-y-5">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Channel Lookup</h2>
                    <p className="text-slate-500 text-sm mt-1">Paste a channel ID, handle, or URL to see detailed analytics.</p>
                </div>

                {apiKeyMissing && (
                    <div className="rounded-xl bg-amber-50 p-4 border border-amber-200 flex items-start gap-3">
                        <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm text-amber-800">
                                You need a YouTube API key to use this feature.{' '}
                                <Link to="/dashboard/settings" className="underline font-medium hover:text-amber-900">Add one in Settings</Link>
                            </p>
                        </div>
                    </div>
                )}

                <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-3 items-end">
                        <div className="w-full">
                            <label htmlFor="channelInput" className="block text-sm font-medium text-slate-700 mb-1.5">
                                Channel
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    ref={inputRef}
                                    id="channelInput"
                                    type="text"
                                    className="block w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                    placeholder="@MrBeast, UCX6OQ3DkcsbYNE6H8uQQuVA, or a YouTube URL"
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
                                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-inset rounded-r-lg"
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
                            className="w-full md:w-auto flex items-center justify-center gap-2 bg-orange-500 text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shrink-0"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Analyzing…
                                </>
                            ) : (
                                'Analyze'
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
                        <div className="flex flex-col items-center gap-3">
                            <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-orange-500"></div>
                            <p className="text-sm text-slate-400">Fetching channel data…</p>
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
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    </motion.div>
                ) : channel ? (
                    <motion.div
                        key="result"
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                    >
                        <ChannelDetails channel={channel} isLoading={false} />
                    </motion.div>
                ) : null}
            </AnimatePresence>

        </motion.div>
    );
}
