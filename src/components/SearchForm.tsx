import React, { useRef } from 'react';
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

function Toggle({ checked, onChange, id }: { checked: boolean; onChange: (v: boolean) => void; id: string }) {
    return (
        <button
            type="button"
            role="switch"
            id={id}
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 ${checked ? 'bg-orange-500' : 'bg-slate-200'}`}
        >
            <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition ${checked ? 'translate-x-4' : 'translate-x-0'}`}
            />
        </button>
    );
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
    const keywordsInputRef = useRef<HTMLInputElement>(null);
    const minSubsInputRef = useRef<HTMLInputElement>(null);
    const maxSubsInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="space-y-5">
            <div className="flex justify-between items-center">
                <h2 className="text-base font-semibold text-slate-900">Search channels</h2>
            </div>

            {apiKeyMissing && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-xl bg-amber-50 p-4 border border-amber-200 flex items-start gap-3"
                >
                    <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                        <p className="text-sm text-amber-800">
                            You need a YouTube API key to search.{' '}
                            <Link to="/settings" className="underline font-medium hover:text-amber-900">Add one in Settings</Link>
                        </p>
                    </div>
                </motion.div>
            )}

            <div className="bg-white border border-slate-200 p-5 rounded-xl">
                <form onSubmit={onSearch} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 items-end">
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-1.5">
                            <label htmlFor="keywords" className="block text-sm font-medium text-slate-700">Keywords <span className="text-red-400">*</span></label>
                            <span className="text-xs text-slate-400">
                                {keywords.length}/100
                            </span>
                        </div>
                        <div className="relative">
                            <input
                                ref={keywordsInputRef}
                                id="keywords"
                                type="text"
                                className="block w-full rounded-lg border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                placeholder="vlog, tech, gaming…"
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                maxLength={100}
                                required
                            />
                            {keywords.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setKeywords('');
                                        keywordsInputRef.current?.focus();
                                    }}
                                    className="absolute inset-y-0 right-0 flex items-center px-3 rounded-r-lg text-slate-400 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-inset"
                                    aria-label="Clear keywords"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>
                    </div>

                    <div>
                        <MultiSelect
                            label="Countries"
                            options={[
                                ...countries.map(c => ({ label: c.name, value: c.code }))
                            ]}
                            value={selectedCountries}
                            onChange={setSelectedCountries}
                            placeholder="Any country"
                        />
                    </div>

                    <div>
                        <label htmlFor="language" className="block text-sm font-medium text-slate-700 mb-1.5">Language</label>
                        <div className="relative">
                            <select
                                id="language"
                                className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-900 appearance-none focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                            >
                                <option value="">All languages</option>
                                {languages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                        <div className="relative">
                            <select
                                id="category"
                                className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-900 appearance-none focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="">All categories</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="sortBy" className="block text-sm font-medium text-slate-700 mb-1.5">Sort by</label>
                        <div className="relative">
                            <select
                                id="sortBy"
                                className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-900 appearance-none focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="relevance">Relevance</option>
                                <option value="date">Upload date</option>
                                <option value="viewCount">View count</option>
                                <option value="videoCount">Video count</option>
                                <option value="rating">Rating</option>
                                <option value="title">Title</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="maxResults" className="block text-sm font-medium text-slate-700 mb-1.5">Max results</label>
                        <div className="relative">
                            <select
                                id="maxResults"
                                className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-900 appearance-none focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                value={maxResults}
                                onChange={(e) => setMaxResults(Number(e.target.value))}
                            >
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                                <option value={150}>150</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 lg:col-span-2">
                        <div className="flex-1">
                            <label htmlFor="minSubs" className="block text-sm font-medium text-slate-700 mb-1.5">Min subscribers</label>
                            <div className="relative">
                                <input
                                    ref={minSubsInputRef}
                                    id="minSubs"
                                    type="number"
                                    min="0"
                                    placeholder="0"
                                    className="block w-full rounded-lg border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    value={minSubs}
                                    onChange={(e) => setMinSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                                {minSubs !== '' && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMinSubs('');
                                            minSubsInputRef.current?.focus();
                                        }}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 rounded-r-lg text-slate-400 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-inset"
                                        aria-label="Clear min subs"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="flex-1">
                            <label htmlFor="maxSubs" className="block text-sm font-medium text-slate-700 mb-1.5">Max subscribers</label>
                            <div className="relative">
                                <input
                                    ref={maxSubsInputRef}
                                    id="maxSubs"
                                    type="number"
                                    min="0"
                                    placeholder="100000"
                                    className="block w-full rounded-lg border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    value={maxSubs}
                                    onChange={(e) => setMaxSubs(e.target.value === '' ? '' : Number(e.target.value))}
                                />
                                {maxSubs !== '' && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMaxSubs('');
                                            maxSubsInputRef.current?.focus();
                                        }}
                                        className="absolute inset-y-0 right-0 flex items-center px-3 rounded-r-lg text-slate-400 hover:text-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-inset"
                                        aria-label="Clear max subs"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-3">
                        {/* Options row */}
                        <div className="bg-slate-50 p-4 rounded-lg space-y-3">

                            {/* Match Mode */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Info className="h-3.5 w-3.5 text-slate-400" />
                                    <span className="text-sm font-medium text-slate-700" id="match-mode-label">Match mode</span>
                                </div>
                                <div
                                    className="flex items-center gap-1 bg-white rounded-lg p-0.5 border border-slate-200"
                                    role="group"
                                    aria-labelledby="match-mode-label"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setSearchMode('specific')}
                                        aria-pressed={searchMode === 'specific'}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${searchMode === 'specific' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                                    >
                                        Specific (AND)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSearchMode('broad')}
                                        aria-pressed={searchMode === 'broad'}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${searchMode === 'broad' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                                    >
                                        Broad (OR)
                                    </button>
                                </div>
                            </div>

                            {/* Hide Saved */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="group relative flex items-center">
                                        <button
                                            type="button"
                                            className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                                            aria-label="About hide saved"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 text-orange-400 cursor-help" />
                                        </button>
                                        <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity pointer-events-none z-10">
                                            Hides channels you've already saved from results.
                                        </div>
                                    </div>
                                    <label htmlFor="hideSaved" className="text-sm font-medium text-slate-700 cursor-pointer">Hide saved channels</label>
                                </div>
                                <Toggle checked={hideSaved} onChange={setHideSaved} id="hideSaved" />
                            </div>

                        </div>

                        <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg">
                            <Toggle checked={advancedSearch} onChange={setAdvancedSearch} id="advancedToggle" />
                            <label htmlFor="advancedToggle" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
                                Deep search
                            </label>
                        </div>

                        <AnimatePresence>
                            {advancedSearch && (
                                <motion.div
                                    variants={slideDown}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    className="flex items-start gap-2 text-xs text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200"
                                >
                                    <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                    <span>
                                        <strong>Heads up:</strong> Deep search scans video content and uses ~3× more API quota.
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
                                    className="flex items-start gap-2 text-xs text-blue-700 bg-blue-50 p-3 rounded-lg border border-blue-200"
                                >
                                    <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                                    <span>Selecting a category automatically enables deep search.</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="lg:col-span-2 flex flex-col justify-end gap-2.5">
                        <motion.button
                            variants={buttonClick}
                            whileHover="whileHover"
                            whileTap="whileTap"
                            type="submit"
                            disabled={loading || apiKeyMissing}
                            className="flex w-full items-center justify-center gap-2 bg-orange-500 text-white rounded-lg px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                    >
                                        <Loader2 className="h-4 w-4" />
                                    </motion.div>
                                    Searching…
                                </>
                            ) : (
                                <><Search className="h-4 w-4" /> Search</>
                            )}
                        </motion.button>
                        <motion.button
                            variants={buttonClick}
                            whileHover="whileHover"
                            whileTap="whileTap"
                            type="button"
                            onClick={onReset}
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg px-4 py-2.5 transition-colors disabled:opacity-50"
                        >
                            <RotateCcw className="h-4 w-4" /> Reset filters
                        </motion.button>
                    </div>
                </form>
            </div>
        </div>
    );
}
