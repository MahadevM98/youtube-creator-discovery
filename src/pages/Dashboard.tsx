import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { YouTubeService, type SearchFilters, type YouTubeChannel } from '../services/youtube';
import { supabase } from '../lib/supabase';
import { sanitizeForCsv, validateSearchQuery } from '../lib/security';
import { TrendingUp } from 'lucide-react';
import Papa from 'papaparse';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { SearchForm } from '../components/SearchForm';
import { SearchResults } from '../components/SearchResults';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import SEO from '../components/SEO';
import { ChannelAnalyticsModal } from '../components/ChannelAnalyticsModal';

export default function Dashboard() {
    const { user, profile } = useAuth();
    const isActive = profile?.is_active;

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

    useEffect(() => {
        if (user) {
            fetchApiKey();
        }
    }, [user, fetchApiKey]);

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

    if (!isActive) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                <SEO title="Dashboard" />
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h2>
                    <p className="text-slate-500">Welcome back, {profile?.full_name || user?.email}</p>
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
            className="space-y-8 pb-10"
        >
            <SEO title="Dashboard" />
            {/* Header & Help */}
            <motion.div variants={fadeInUp} className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">Dashboard</h2>
                    <p className="text-slate-500 text-sm">Welcome back, {profile?.full_name || user?.email}</p>
                </div>

                <div className="glass-panel p-4 md:p-6 rounded-lg flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-primary" />
                            Search Tips
                        </h3>
                        <p className="text-sm text-slate-600 max-w-2xl">
                            <strong>Keywords:</strong> Enter multiple keywords. Use <strong>"Specific Match"</strong> to find channels matching ALL words. Use <strong>"Broad Match"</strong> to find ANY of them.
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                            Results are retrieved directly from YouTube API V3.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Search Section */}
            <motion.div variants={fadeInUp}>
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

            {/* Results Section */}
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
                                <h3 className="text-sm font-bold text-red-800">Search Failed</h3>
                                <p className="text-sm text-red-600 mt-1">{error}</p>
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
