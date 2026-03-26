import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { YouTubeService, type SearchFilters, type YouTubeChannel } from '../services/youtube';
import { supabase } from '../lib/supabase';
import { sanitizeForCsv, validateSearchQuery } from '../lib/security';
import { TrendingUp, Search, Users, BarChart3, Zap, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import Papa from 'papaparse';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { SearchForm } from '../components/SearchForm';
import { SearchResults } from '../components/SearchResults';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import SEO from '../components/SEO';
import { ChannelAnalyticsModal } from '../components/ChannelAnalyticsModal';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { user, profile } = useAuth();
    const isActive = profile?.is_active;

    // Dashboard Stats
    const [statsLoading, setStatsLoading] = useState(true);
    const [channelsAnalyzed, setChannelsAnalyzed] = useState(0);
    const [discoverySearches, setDiscoverySearches] = useState(0);
    const [creatorsFound, setCreatorsFound] = useState(0);

    // Search panel collapsed state
    const [searchOpen, setSearchOpen] = useState(false);

    // Search State
    const [keywords, setKeywords] = useState('');
    const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
    const [language, setLanguage] = useState('');
    const [category, setCategory] = useState('');
    const [sortBy, setSortBy] = useState<string>('relevance');
    const [maxResults, setMaxResults] = useState<number>(50);
    const [minSubs, setMinSubs] = useState<number | ''>('');
    const [maxSubs, setMaxSubs] = useState<number | ''>('');
    const [advancedSearch, setAdvancedSearch] = useState(false);

    // New Toggles
    const [searchMode, setSearchMode] = useState<'specific' | 'broad'>('specific');
    const [hideSaved, setHideSaved] = useState(false);

    // Analytics State
    const [analyticsModalOpen, setAnalyticsModalOpen] = useState(false);
    const [selectedChannel, setSelectedChannel] = useState<YouTubeChannel | null>(null);
    const [analyticsLoading, setAnalyticsLoading] = useState(false);

    // Pagination State
    const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);
    const [currentPageToken, setCurrentPageToken] = useState<string | undefined>(undefined);
    const [tokenHistory, setTokenHistory] = useState<(string | undefined)[]>([]);

    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<YouTubeChannel[]>([]);
    const [hiddenCount, setHiddenCount] = useState(0);
    const [error, setError] = useState('');
    const [apiKey, setApiKey] = useState('');
    const [apiKeyMissing, setApiKeyMissing] = useState(false);

    const fetchApiKey = React.useCallback(async () => {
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
    }, [user?.id]);

    const fetchDashboardStats = useCallback(async () => {
        if (!user) return;
        setStatsLoading(true);
        try {
            const [channelRes, searchRes, resultsRes] = await Promise.all([
                supabase.from('channel_history').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
                supabase.from('searches').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
                supabase.from('search_results').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
            ]);
            setChannelsAnalyzed(channelRes.count ?? 0);
            setDiscoverySearches(searchRes.count ?? 0);
            setCreatorsFound(resultsRes.count ?? 0);
        } catch (err) {
            console.error('Failed to fetch stats:', err);
        } finally {
            setStatsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchApiKey();
            fetchDashboardStats();
        }
    }, [user, fetchApiKey, fetchDashboardStats]);

    const handleReset = () => {
        setKeywords('');
        setSelectedCountries([]);
        setLanguage('');
        setCategory('');
        setSortBy('relevance');
        setMaxResults(50);
        setMinSubs('');
        setMaxSubs('');
        setAdvancedSearch(false);
        setSearchMode('specific');
        setHideSaved(false);
        setResults([]);
        setError('');
        setHiddenCount(0);

        // Reset Pagination
        setNextPageToken(undefined);
        setCurrentPageToken(undefined);
        setTokenHistory([]);
    };

    const executeSearch = async (pageToken?: string) => {
        if (!apiKey) {
            setError('Please add your YouTube API Key in settings first.');
            return;
        }
        setLoading(true);
        setError('');
        setResults([]);
        setHiddenCount(0);

        try {
            const service = new YouTubeService(apiKey);

            // Step 1: Prepare "Hide Saved" set if enabled
            const savedChannelIds = new Set<string>();
            if (hideSaved && user) {
                const { data: savedData, error: savedError } = await supabase
                    .from('search_results')
                    .select('channel_url')
                    .eq('user_id', user.id);

                if (!savedError && savedData) {
                    savedData.forEach(row => {
                        const url = row.channel_url;
                        if (url.includes('/channel/')) {
                            const id = url.split('/channel/')[1].split('/')[0];
                            savedChannelIds.add(id);
                        } else if (url.includes('/@')) {
                            const handle = '@' + url.split('/@')[1].split('/')[0];
                            savedChannelIds.add(handle);
                        }
                    });
                }
            }

            const apiRegionCode = selectedCountries.length > 0 ? selectedCountries[0] : undefined;

            const filters: SearchFilters = {
                q: keywords,
                regionCode: apiRegionCode,
                allowedCountries: selectedCountries.length > 0 ? selectedCountries : undefined,
                relevanceLanguage: language || undefined,
                videoCategoryId: category || undefined,
                order: sortBy as SearchFilters['order'],
                minSubs: minSubs === '' ? undefined : Number(minSubs),
                maxSubs: maxSubs === '' ? undefined : Number(maxSubs),
                maxResults: maxResults,
                advanced: advancedSearch,
                mode: searchMode,
                pageToken: pageToken
            };

            const response = await service.searchChannels(filters);
            setNextPageToken(response.nextPageToken);

            let finalResults = response.channels;

            if (hideSaved && savedChannelIds.size > 0) {
                const initialCount = finalResults.length;
                finalResults = finalResults.filter(ch => {
                    if (savedChannelIds.has(ch.id)) return false;
                    if (ch.customUrl && savedChannelIds.has(ch.customUrl)) return false;
                    return true;
                });
                const droppedCount = initialCount - finalResults.length;
                setHiddenCount(droppedCount);
            }

            setResults(finalResults);

            if (finalResults.length === 0) {
                setError('No channels found matching criteria.');
            } else if (user) {
                try {
                    let searchId: string | null = null;

                    if (!pageToken) {
                        const safeKeywords = validateSearchQuery(keywords);
                        const kwList = safeKeywords.split(/,| /).map(k => k.trim()).filter(k => k);
                        const { data: searchData, error: searchError } = await supabase
                            .from('searches')
                            .insert({
                                user_id: user.id,
                                keywords: kwList,
                                country: selectedCountries.join(',') || 'ALL',
                                min_subs: minSubs === '' ? null : Number(minSubs),
                                max_subs: maxSubs === '' ? null : Number(maxSubs),
                                language: language || null,
                                category: category || null
                            })
                            .select()
                            .single();

                        if (searchError) throw searchError;
                        if (searchData) searchId = searchData.id;
                    }

                    if (searchId) {
                        const resultsToInsert = finalResults.map(ch => ({
                            search_id: searchId,
                            user_id: user.id,
                            channel_name: ch.title,
                            channel_url: `https://www.youtube.com/${ch.customUrl || 'channel/' + ch.id}`,
                            subscriber_count: parseInt(ch.statistics?.subscriberCount || '0'),
                            video_count: parseInt(ch.statistics?.videoCount || '0'),
                            country: ch.country,
                            description: ch.description,
                            published_at: ch.publishedAt
                        }));

                        const { error: resultsError } = await supabase
                            .from('search_results')
                            .insert(resultsToInsert);

                        if (resultsError) throw resultsError;
                    }
                } catch (err) {
                    console.error('Failed to save search history:', err);
                }
            }
        } catch (err: unknown) {
            console.error(err);
            if (err instanceof Error) {
                setError(err.message || 'Search failed.');
            } else {
                setError('Search failed.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setNextPageToken(undefined);
        setCurrentPageToken(undefined);
        setTokenHistory([]);
        executeSearch(undefined);
    };

    const handleNextPage = () => {
        if (nextPageToken) {
            setTokenHistory(prev => [...prev, currentPageToken]);
            setCurrentPageToken(nextPageToken);
            executeSearch(nextPageToken);
        }
    };

    const handlePrevPage = () => {
        if (tokenHistory.length > 0) {
            const prevToken = tokenHistory[tokenHistory.length - 1];
            setTokenHistory(prev => prev.slice(0, -1));
            setCurrentPageToken(prevToken);
            executeSearch(prevToken);
        }
    };

    const handleViewAnalytics = async (channel: YouTubeChannel) => {
        setAnalyticsModalOpen(true);
        setSelectedChannel(channel);
        setAnalyticsLoading(true);

        try {
            const service = new YouTubeService(apiKey);
            const detailedChannel = await service.getChannelAnalytics(channel.id);
            if (detailedChannel) {
                setSelectedChannel(detailedChannel);
            }
        } catch (err) {
            console.error('Failed to fetch analytics:', err);
        } finally {
            setAnalyticsLoading(false);
        }
    };

    const handleExportCSV = () => {
        if (results.length === 0) return;
        const rows = results.map(r => ({
            Channel: sanitizeForCsv(r.title),
            URL: sanitizeForCsv(`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`),
            Subscribers: sanitizeForCsv(r.statistics?.subscriberCount || 0),
            Videos: sanitizeForCsv(r.statistics?.videoCount || 0),
            Country: sanitizeForCsv(r.country),
            Description: sanitizeForCsv(r.description)
        }));
        downloadCSV(rows, `youtube_results_${new Date().toISOString()}.csv`);
    };

    const downloadCSV = (rows: Record<string, unknown>[], filename: string) => {
        const csv = Papa.unparse(rows);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    const statItems = [
        { label: 'Channels analyzed', value: channelsAnalyzed, icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Discovery searches', value: discoverySearches, icon: Search, color: 'text-violet-600', bg: 'bg-violet-50' },
        { label: 'Creators found', value: creatorsFound, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    ];

    if (!isActive) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <SEO title="Dashboard" />
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h2>
                    <p className="text-sm text-slate-500 mt-1">Welcome back, {profile?.full_name || user?.email}</p>
                </div>
                <ActivationPlaceholder />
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
            <SEO title="Dashboard" />

            {/* ═══════════════ HERO SECTION ═══════════════ */}
            <motion.div variants={fadeInUp}>
                <div className="hero-gradient rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

                    <div className="relative z-10">
                        <p className="text-sm font-medium text-slate-300 mb-1">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
                            {getGreeting()}, {profile?.full_name?.split(' ')[0] || 'there'}
                        </h2>
                        <p className="text-slate-400 text-base max-w-lg">
                            Find your next creator partnership and grow your network.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* ═══════════════ STATS ROW ═══════════════ */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {statItems.map((stat) => (
                    <div key={stat.label} className="stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 mb-1">
                            {statsLoading ? (
                                <span className="inline-block w-10 h-7 bg-slate-100 rounded animate-pulse" />
                            ) : (
                                stat.value.toLocaleString()
                            )}
                        </p>
                        <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                ))}
            </motion.div>

            {/* ═══════════════ QUICK ACTIONS ═══════════════ */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Discover Creators Card */}
                <button
                    onClick={() => setSearchOpen(!searchOpen)}
                    className="action-card bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 text-left w-full"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                <Search className="h-6 w-6 text-orange-600" />
                            </div>
                            <h3 className="text-base font-semibold text-slate-900 mb-1">Discover creators</h3>
                            <p className="text-sm text-slate-500">Search YouTube by keyword, category, and subscriber count.</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                    </div>
                </button>

                {/* Analyze Channel Card */}
                <Link
                    to="/dashboard/analysis"
                    className="action-card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 text-left block"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                                <Zap className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-base font-semibold text-slate-900 mb-1">Analyze a channel</h3>
                            <p className="text-sm text-slate-500">Look up any channel's subscribers, views, and content breakdown.</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                    </div>
                </Link>
            </motion.div>

            {/* ═══════════════ COLLAPSIBLE SEARCH PANEL ═══════════════ */}
            <motion.div variants={fadeInUp}>
                <button
                    onClick={() => setSearchOpen(!searchOpen)}
                    aria-expanded={searchOpen}
                    aria-controls="search-form-panel"
                    className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-xl px-5 py-3.5 hover:border-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                    <div className="flex items-center gap-3">
                        <TrendingUp className="h-4 w-4 text-orange-500" />
                        <span className="font-medium text-slate-800 text-sm">Search for creators</span>
                        <span className="text-xs text-slate-400 hidden sm:inline">— find YouTube channels matching your criteria</span>
                    </div>
                    {searchOpen ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" />
                    ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" />
                    )}
                </button>

                <AnimatePresence>
                    {searchOpen && (
                        <motion.div
                            id="search-form-panel"
                            initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="mt-4"
                        >
                            <SearchForm
                                keywords={keywords}
                                setKeywords={setKeywords}
                                selectedCountries={selectedCountries}
                                setSelectedCountries={setSelectedCountries}
                                language={language}
                                setLanguage={setLanguage}
                                category={category}
                                setCategory={setCategory}
                                sortBy={sortBy}
                                setSortBy={setSortBy}
                                maxResults={maxResults}
                                setMaxResults={setMaxResults}
                                minSubs={minSubs}
                                setMinSubs={setMinSubs}
                                maxSubs={maxSubs}
                                setMaxSubs={setMaxSubs}
                                advancedSearch={advancedSearch}
                                setAdvancedSearch={setAdvancedSearch}
                                searchMode={searchMode}
                                setSearchMode={setSearchMode}
                                hideSaved={hideSaved}
                                setHideSaved={setHideSaved}
                                loading={loading}
                                apiKeyMissing={apiKeyMissing}
                                onSearch={handleSearch}
                                onReset={handleReset}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* ═══════════════ RESULTS SECTION ═══════════════ */}
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="skeleton"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <SkeletonLoader />
                    </motion.div>
                ) : results.length > 0 ? (
                    <motion.div
                        key="results"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, y: 20 }}
                    >
                        <SearchResults
                            results={results}
                            hiddenCount={hiddenCount}
                            onExportCSV={handleExportCSV}
                            onViewAnalytics={handleViewAnalytics}
                            onNextPage={handleNextPage}
                            onPrevPage={handlePrevPage}
                            hasNextPage={!!nextPageToken}
                            hasPrevPage={tokenHistory.length > 0}
                            isLoading={loading}
                        />
                    </motion.div>
                ) : error ? (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                    >
                        {error === 'No channels found matching criteria.' ? (
                            <EmptyState onReset={handleReset} />
                        ) : (
                            <div className="rounded-xl bg-red-50 p-4 border border-red-200 text-center">
                                <p className="text-sm text-red-600">{error}</p>
                            </div>
                        )}
                    </motion.div>
                ) : null}
            </AnimatePresence>

            <ChannelAnalyticsModal
                isOpen={analyticsModalOpen}
                onClose={() => setAnalyticsModalOpen(false)}
                channel={selectedChannel}
                isLoading={analyticsLoading}
            />
        </motion.div>
    );
}
