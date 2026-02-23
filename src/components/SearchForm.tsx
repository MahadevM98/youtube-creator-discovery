import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, AlertCircle, Info, Loader2, RotateCcw, X } from 'lucide-react';
import { MultiSelect } from './MultiSelect';
import { countries } from '../data/countries';
import { languages } from '../data/languages';
import { categories } from '../data/categories';
import { slideDown, buttonClick } from '../lib/animations';

interface SearchFormProps {
    keywords: string;
    setKeywords: (value: string) => void;
    selectedCountries: string[];
    setSelectedCountries: (value: string[]) => void;
    language: string;
    setLanguage: (value: string) => void;
    category: string;
    setCategory: (value: string) => void;
    sortBy: string;
    setSortBy: (value: string) => void;
    maxResults: number;
    setMaxResults: (value: number) => void;
    minSubs: number | '';
    setMinSubs: (value: number | '') => void;
    maxSubs: number | '';
    setMaxSubs: (value: number | '') => void;
    advancedSearch: boolean;
    setAdvancedSearch: (value: boolean) => void;
    searchMode: 'specific' | 'broad';
    setSearchMode: (value: 'specific' | 'broad') => void;
    hideSaved: boolean;
    setHideSaved: (value: boolean) => void;
    loading: boolean;
    apiKeyMissing: boolean;
    onSearch: (e: React.FormEvent) => void;
    onReset: () => void;
}

export function SearchForm({
    keywords,
    setKeywords,
    selectedCountries,
    setSelectedCountries,
    language,
    setLanguage,
    category,
    setCategory,
    sortBy,
    setSortBy,
    maxResults,
    setMaxResults,
    minSubs,
    setMinSubs,
    maxSubs,
    setMaxSubs,
    advancedSearch,
    setAdvancedSearch,
    searchMode,
    setSearchMode,
    hideSaved,
    setHideSaved,
    loading,
    apiKeyMissing,
    onSearch,
    onReset
}: SearchFormProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isMac] = useState(() =>
        typeof navigator !== 'undefined' ? navigator.userAgent.toUpperCase().indexOf('MAC') >= 0 : false
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="space-y-6">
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
                <form onSubmit={onSearch} className="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4 items-end">
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-2">
                            <label htmlFor="keywords" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Keywords <span className="text-red-500">*</span></label>
                            <span className="text-xs text-slate-400 font-medium" aria-hidden="true">
                                {keywords.length}/100
                            </span>
                        </div>
                        <div className="relative">
                            <input
                                ref={inputRef}
                                id="keywords"
                                type="text"
                                className="glass-input block w-full rounded-lg py-2.5 pl-4 pr-10 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm"
                                placeholder="vlog, tech, gaming..."
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                maxLength={100}
                                required
                                aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
                            />
                            {keywords.length === 0 && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-slate-400 bg-slate-100 border border-slate-200 rounded-md font-sans shadow-sm">
                                        <span className="text-[10px]">{isMac ? '⌘' : 'Ctrl'}</span>K
                                    </kbd>
                                </div>
                            )}
                            {keywords.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setKeywords('');
                                        inputRef.current?.focus();
                                    }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 transition-colors"
                                    aria-label="Clear keywords"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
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
                        <label htmlFor="language" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Language</label>
                        <div className="relative mt-2">
                            <select
                                id="language"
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
                        <label htmlFor="category" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Category</label>
                        <div className="relative mt-2">
                            <select
                                id="category"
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
                        <label htmlFor="sortBy" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Sort By</label>
                        <div className="relative mt-2">
                            <select
                                id="sortBy"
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
                        <label htmlFor="maxResults" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Max Results</label>
                        <div className="relative mt-2">
                            <select
                                id="maxResults"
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
                            <label htmlFor="minSubs" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Min Subs</label>
                            <div className="relative">
                                <input
                                    id="minSubs"
                                    type="number"
                                    min="0"
                                    placeholder="0"
                                    className="glass-input block w-full rounded-lg py-2.5 pl-4 pr-10 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    value={minSubs}
                                    onChange={(e) => setMinSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                                {minSubs !== '' && (
                                    <button
                                        type="button"
                                        onClick={() => setMinSubs('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 transition-colors"
                                        aria-label="Clear min subs"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1">
                            <label htmlFor="maxSubs" className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Max Subs</label>
                            <div className="relative">
                                <input
                                    id="maxSubs"
                                    type="number"
                                    min="0"
                                    placeholder="100000"
                                    className="glass-input block w-full rounded-lg py-2.5 pl-4 pr-10 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-base md:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    value={maxSubs}
                                    onChange={(e) => setMaxSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                                {maxSubs !== '' && (
                                    <button
                                        type="button"
                                        onClick={() => setMaxSubs('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full p-1 transition-colors"
                                        aria-label="Clear max subs"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {/* Search Logic Toggles */}
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">

                            {/* Match Mode */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Info className="h-4 w-4 text-slate-400" />
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700" id="match-mode-label">Match Mode</span>
                                </div>
                                <div
                                    className="flex items-center gap-2 bg-white rounded-lg p-1 border border-slate-200"
                                    role="group"
                                    aria-labelledby="match-mode-label"
                                >
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        type="button"
                                        onClick={() => setSearchMode('specific')}
                                        aria-pressed={searchMode === 'specific'}
                                        className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${searchMode === 'specific' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                    >
                                        Specific (AND)
                                    </motion.button>
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        type="button"
                                        onClick={() => setSearchMode('broad')}
                                        aria-pressed={searchMode === 'broad'}
                                        className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${searchMode === 'broad' ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                    >
                                        Broad (OR)
                                    </motion.button>
                                </div>
                            </div>

                            {/* Hide Saved */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="group relative flex items-center">
                                        <button
                                            type="button"
                                            className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                                            aria-label="Information about hiding saved channels"
                                        >
                                            <AlertCircle className="h-4 w-4 text-orange-500 cursor-help" />
                                        </button>
                                        <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity pointer-events-none z-10">
                                            Checking this will filter out any channels you have previously saved to the database.
                                        </div>
                                    </div>
                                    <label htmlFor="hideSaved" className="text-xs font-bold uppercase tracking-wider text-slate-700 cursor-pointer">Hide Previously Saved</label>
                                </div>
                                <div className="relative inline-block w-10 h-5 align-middle select-none transition duration-200 ease-in">
                                    <input
                                        type="checkbox"
                                        id="hideSaved"
                                        className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-2 border-slate-300 appearance-none cursor-pointer checked:right-0 checked:border-primary checked:bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
                                    className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-2 border-slate-300 appearance-none cursor-pointer checked:right-0 checked:border-primary checked:bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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

                    <div className="lg:col-span-2 flex flex-col justify-end gap-3">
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
                        <motion.button
                             variants={buttonClick}
                             whileHover="whileHover"
                             whileTap="whileTap"
                             type="button"
                             onClick={onReset}
                             disabled={loading}
                             className="flex w-full items-center justify-center gap-2 bg-slate-100 text-slate-600 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-bold hover:bg-slate-200 transition-all disabled:opacity-50 uppercase tracking-wider"
                         >
                            <RotateCcw className="h-4 w-4" /> Reset Filters
                         </motion.button>
                    </div>
                </form>
            </div>
        </div>
    );
}
