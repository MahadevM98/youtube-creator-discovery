import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { Link } from 'react-router-dom';
import { YouTubeService, type SearchFilters } from '../services/youtube';
import { countries } from '../data/countries';
import { languages } from '../data/languages';
import { categories } from '../data/categories';
import { supabase } from '../lib/supabase';
import { sanitizeForCsv } from '../lib/security';
import { Search, AlertCircle, TrendingUp, ArrowRight, Download, Video, Users, Info, Loader2 } from 'lucide-react';
import Papa from 'papaparse';
import { MultiSelect } from '../components/MultiSelect';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, slideDown, buttonClick } from '../lib/animations';

interface ChannelResult {
    id: string;
    title: string;
    description: string;
    customUrl?: string;
    publishedAt: string;
    thumbnailUrl: string;
    country?: string;
    statistics?: {
        viewCount: string;
        subscriberCount: string;
        videoCount: string;
        hiddenSubscriberCount: boolean;
    };
}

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

    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<ChannelResult[]>([]);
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

    const executeSearch = async () => {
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
                mode: searchMode
            };

            const response = await service.searchChannels(filters);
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
                    const kwList = keywords.split(/,| /).map(k => k.trim()).filter(k => k);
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

                    if (searchData) {
                        const resultsToInsert = finalResults.map(ch => ({
                            search_id: searchData.id,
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
        executeSearch();
    };


    const handleExportCSV = () => {
        if (results.length === 0) return;
        const rows = results.map(r => ({
            Channel: sanitizeForCsv(r.title),
            URL: sanitizeForCsv(`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`),
            Subscribers: r.statistics?.subscriberCount || 0,
            Videos: r.statistics?.videoCount || 0,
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
            <motion.div variants={fadeInUp} className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">Search Channels</h2>
                </div>

                {apiKeyMissing && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-xl bg-orange-50 p-4 border border-orange-200 flex items-start sm:items-center"
                    >
                        <AlertCircle className="h-5 w-5 text-orange-600 mr-3 mt-0.5 sm:mt-0" />
                        <div>
                            <h3 className="text-sm font-semibold text-orange-800">Missing API Key</h3>
                            <p className="mt-1 text-sm text-orange-700">
                                You need to set up your YouTube Data API Key in <Link to="/settings" className="underline font-medium hover:text-orange-900">Settings</Link> to search.
                            </p>
                        </div>
                    </motion.div>
                )}

                <div className="glass-panel p-4 md:p-6 rounded-xl">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4 items-end">
                        <div className="lg:col-span-2">
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Keywords <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm"
                                placeholder="vlog, tech, gaming..."
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            {/* MultiSelect handles strict country filtering */}
                            <MultiSelect
                                label="Countries"
                                options={[
                                    // Use regions as groups? For now just use countries list for strict selection
                                    ...countries.map(c => ({ label: c.name, value: c.code }))
                                ]}
                                value={selectedCountries}
                                onChange={setSelectedCountries}
                                placeholder="Any Country"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Language</label>
                            <div className="relative mt-2">
                                <select
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 shadow-sm appearance-none focus:outline-none focus:ring-1 text-base md:text-sm bg-white"
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                >
                                    <option className="bg-white text-slate-900" value="">All Languages</option>
                                    {languages.map(l => <option className="bg-white text-slate-900" key={l.code} value={l.code}>{l.name}</option>)}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Category</label>
                            <div className="relative mt-2">
                                <select
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 shadow-sm appearance-none focus:outline-none focus:ring-1 text-base md:text-sm bg-white"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option className="bg-white text-slate-900" value="">All Categories</option>
                                    {categories.map(c => <option className="bg-white text-slate-900" key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Sort By</label>
                            <div className="relative mt-2">
                                <select
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 shadow-sm appearance-none focus:outline-none focus:ring-1 text-base md:text-sm bg-white"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option className="bg-white text-slate-900" value="relevance">Relevance</option>
                                    <option className="bg-white text-slate-900" value="date">Upload Date</option>
                                    <option className="bg-white text-slate-900" value="viewCount">View Count</option>
                                    <option className="bg-white text-slate-900" value="videoCount">Video Count</option>
                                    <option className="bg-white text-slate-900" value="rating">Rating</option>
                                    <option className="bg-white text-slate-900" value="title">Title</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Max Results</label>
                            <div className="relative mt-2">
                                <select
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 shadow-sm appearance-none focus:outline-none focus:ring-1 text-base md:text-sm bg-white"
                                    value={maxResults}
                                    onChange={(e) => setMaxResults(Number(e.target.value))}
                                >
                                    <option className="bg-white text-slate-900" value={50}>50</option>
                                    <option className="bg-white text-slate-900" value={100}>100</option>
                                    <option className="bg-white text-slate-900" value={150}>150</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 lg:col-span-2">
                            <div className="flex-1">
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Min Subs</label>
                                <input
                                    type="number"
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm"
                                    value={minSubs}
                                    onChange={(e) => setMinSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Max Subs</label>
                                <input
                                    type="number"
                                    className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm"
                                    value={maxSubs}
                                    onChange={(e) => setMaxSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-4">
                            {/* Search Logic Toggles */}
                             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">

                                {/* Match Mode */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Info className="h-4 w-4 text-slate-400" />
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Match Mode</label>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-200">
                                        <motion.button
                                            whileTap={{ scale: 0.95 }}
                                            type="button"
                                            onClick={() => setSearchMode('specific')}
                                            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${searchMode === 'specific' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                        >
                                            Specific (AND)
                                        </motion.button>
                                        <motion.button
                                            whileTap={{ scale: 0.95 }}
                                            type="button"
                                            onClick={() => setSearchMode('broad')}
                                            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${searchMode === 'broad' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                        >
                                            Broad (OR)
                                        </motion.button>
                                    </div>
                                </div>

                                {/* Hide Saved */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="group relative flex items-center">
                                            <AlertCircle className="h-4 w-4 text-orange-500 cursor-help" />
                                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                                Checking this will filter out any channels you have previously saved to the database.
                                            </div>
                                        </div>
                                        <label htmlFor="hideSaved" className="text-xs font-bold uppercase tracking-wider text-slate-700 cursor-pointer">Hide Previously Saved</label>
                                    </div>
                                    <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                                        <input
                                            type="checkbox"
                                            id="hideSaved"
                                            className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-2 border-slate-300 appearance-none cursor-pointer checked:right-0 checked:border-primary checked:bg-primary focus:outline-none"
                                            style={{ right: hideSaved ? '0' : 'auto', left: hideSaved ? 'auto' : '0' }}
                                            checked={hideSaved}
                                            onChange={(e) => setHideSaved(e.target.checked)}
                                        />
                                        <label
                                            htmlFor="hideSaved"
                                            className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${hideSaved ? 'bg-orange-100' : 'bg-slate-200'}`}
                                        ></label>
                                    </div>
                                </div>

                            </div>

                            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                                    <input
                                        type="checkbox"
                                        id="advancedToggle"
                                        className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-2 border-slate-300 appearance-none cursor-pointer checked:right-0 checked:border-primary checked:bg-primary focus:outline-none"
                                        style={{ right: advancedSearch ? '0' : 'auto', left: advancedSearch ? 'auto' : '0' }}
                                        checked={advancedSearch}
                                        onChange={(e) => setAdvancedSearch(e.target.checked)}
                                    />
                                    <label
                                        htmlFor="advancedToggle"
                                        className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${advancedSearch ? 'bg-orange-100' : 'bg-slate-200'}`}
                                    ></label>
                                </div>
                                <label htmlFor="advancedToggle" className="text-xs font-bold uppercase tracking-wider text-slate-700 cursor-pointer select-none">
                                    Enable Deep Search
                                </label>
                            </div>

                            <AnimatePresence>
                                {advancedSearch && (
                                    <motion.div
                                        variants={slideDown}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex items-start gap-2 text-xs text-orange-800 bg-orange-50 p-2 rounded border border-orange-200"
                                    >
                                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <span>
                                            <strong>Quota Warning:</strong> Deep search scans video content. This uses ~3x more API quota than standard search.
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <AnimatePresence>
                                {category && (
                                    <motion.div
                                        variants={slideDown}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex items-start gap-2 text-xs text-blue-800 bg-blue-50 p-2 rounded border border-blue-200"
                                    >
                                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                        <span>
                                            <strong>Category Search:</strong> Selecting a category automatically enables Deep Search.
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="lg:col-span-2 flex flex-col justify-end">
                            <motion.button
                                variants={buttonClick}
                                whileHover="whileHover"
                                whileTap="whileTap"
                                type="submit"
                                disabled={loading || apiKeyMissing}
                                className="flex w-full items-center justify-center gap-2 bg-primary text-white border border-transparent rounded-lg px-4 py-2.5 text-sm font-bold shadow-md hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
                            >
                                {loading ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                        >
                                            <Loader2 className="h-4 w-4" />
                                        </motion.div>
                                        Searching...
                                    </>
                                ) : (
                                    <><Search className="h-4 w-4" /> Start Search</>
                                )}
                            </motion.button>
                        </div>
                    </form>
                    {error && <p role="alert" className="mt-4 text-sm text-red-600 font-bold border border-red-200 bg-red-50 p-2 text-center rounded-lg">{error}</p>}
                </div>
            </motion.div>

            {/* Results Section */}
            <AnimatePresence>
                {results.length > 0 && (
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, y: 20 }}
                        className="glass-panel rounded-xl overflow-hidden"
                    >
                        <motion.div variants={fadeInUp} className="border-b border-slate-200 bg-slate-50 px-4 md:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm">
                                    Search Results <span className="text-primary">({results.length})</span>
                                </h3>
                                {hiddenCount > 0 && (
                                    <p className="text-[10px] text-orange-600 font-semibold mt-1">
                                        {hiddenCount} results hidden (previously saved)
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center gap-4">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleExportCSV}
                                    className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold text-primary hover:text-orange-700 transition-colors uppercase tracking-wider border border-primary/20 px-3 py-1.5 rounded-lg hover:bg-orange-50"
                                >
                                    <Download className="h-3 w-3" /> Export CSV
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Desktop Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wide">Channel</th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-teal-700 uppercase tracking-wide">Growth Stats</th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-purple-700 uppercase tracking-wide">Creative Niche</th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wide">Country</th>
                                        <th scope="col" className="relative px-6 py-4"><span className="sr-only">Actions</span></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {results.map((r) => {
                                        const isTopTier = parseInt(r.statistics?.subscriberCount || '0') > 1000000;
                                        return (
                                            <motion.tr
                                                variants={fadeInUp}
                                                key={`desktop-${r.id}`}
                                                className={`hover:bg-slate-50 transition-colors group ${isTopTier ? 'bg-amber-50' : ''}`}
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-10 w-10 flex-shrink-0 relative">
                                                            <img loading="lazy" className={`h-10 w-10 rounded-lg object-cover border ${isTopTier ? 'border-amber-400' : 'border-slate-200'} group-hover:border-primary/50 transition-colors`} src={r.thumbnailUrl} alt="" />
                                                            {isTopTier && <div className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] font-bold px-1 rounded-full shadow-sm">TOP</div>}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className={`text-sm font-bold ${isTopTier ? 'text-amber-700' : 'text-slate-900'} group-hover:text-primary transition-colors`}>
                                                                {r.title}
                                                            </div>
                                                            <div className="text-xs text-slate-500 truncate max-w-xs">{r.description?.slice(0, 50)}{r.description?.length > 50 ? '...' : ''}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center gap-2 text-teal-700 font-medium text-sm">
                                                        <Users className="h-3 w-3" />
                                                        {parseInt(r.statistics?.subscriberCount || '0').toLocaleString()}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center gap-2 text-purple-700 text-sm">
                                                        <Video className="h-3 w-3" />
                                                        {parseInt(r.statistics?.videoCount || '0').toLocaleString()}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="inline-flex items-center border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 rounded">
                                                        {r.country || 'N/A'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-bold">
                                                    <a
                                                        href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-primary hover:text-orange-700 inline-flex items-center gap-1 uppercase tracking-wider transition-colors"
                                                        aria-label={`View channel ${r.title} on YouTube`}
                                                    >
                                                        View <ArrowRight className="h-3 w-3" />
                                                    </a>
                                                </td>
                                            </motion.tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile List/Card View */}
                        <div className="md:hidden divide-y divide-slate-200 bg-white">
                            {results.map((r) => {
                                const isTopTier = parseInt(r.statistics?.subscriberCount || '0') > 1000000;
                                return (
                                    <motion.div
                                        variants={fadeInUp}
                                        key={`mobile-${r.id}`}
                                        className={`p-4 ${isTopTier ? 'bg-amber-50/40' : ''}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="relative flex-shrink-0">
                                                <img
                                                    loading="lazy"
                                                    className={`h-12 w-12 rounded-lg object-cover border ${isTopTier ? 'border-amber-400' : 'border-slate-200'}`}
                                                    src={r.thumbnailUrl}
                                                    alt=""
                                                />
                                                {isTopTier && <div className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">TOP</div>}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <h4 className={`text-sm font-bold truncate pr-2 ${isTopTier ? 'text-amber-800' : 'text-slate-900'}`}>
                                                        {r.title}
                                                    </h4>
                                                </div>
                                                <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                                                    {r.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 grid grid-cols-3 gap-2 py-3 border-y border-slate-100/80">
                                            <div className="text-center">
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Subscribers</div>
                                                <div className="text-sm font-bold text-teal-700 flex items-center justify-center gap-1">
                                                    <Users className="h-3 w-3" />
                                                    {parseInt(r.statistics?.subscriberCount || '0').toLocaleString()}
                                                </div>
                                            </div>
                                            <div className="text-center border-l border-slate-100">
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Videos</div>
                                                <div className="text-sm font-bold text-purple-700 flex items-center justify-center gap-1">
                                                    <Video className="h-3 w-3" />
                                                    {parseInt(r.statistics?.videoCount || '0').toLocaleString()}
                                                </div>
                                            </div>
                                            <div className="text-center border-l border-slate-100">
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Country</div>
                                                <div className="text-sm font-bold text-slate-600">
                                                    {r.country || 'N/A'}
                                                </div>
                                            </div>
                                        </div>

                                        <a
                                            href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-xs font-bold text-primary uppercase tracking-wider hover:bg-orange-50 transition-colors"
                                        >
                                            View Channel <ArrowRight className="h-3 w-3" />
                                        </a>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Pagination Controls */}
        </motion.div>
    );
}
