import { motion } from 'framer-motion';
import { ArrowRight, Download, Users, Video, ChevronLeft, ChevronRight, BarChart2 } from 'lucide-react';
import type { YouTubeChannel } from '../services/youtube';
import { fadeInUp } from '../lib/animations';

interface SearchResultsProps {
    results: YouTubeChannel[];
    hiddenCount: number;
    onExportCSV: () => void;
    onViewAnalytics?: (channel: YouTubeChannel) => void;
    onNextPage?: () => void;
    onPrevPage?: () => void;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
    isLoading?: boolean;
}

export function SearchResults({
    results,
    hiddenCount,
    onExportCSV,
    onViewAnalytics,
    onNextPage,
    onPrevPage,
    hasNextPage,
    hasPrevPage,
    isLoading
}: SearchResultsProps) {
    if (results.length === 0) return null;

    return (
        <div className="glass-panel rounded-xl overflow-hidden">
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
                        onClick={onExportCSV}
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
                                        <div className="flex items-center justify-end gap-3">
                                            {onViewAnalytics && (
                                                <button
                                                    onClick={() => onViewAnalytics(r)}
                                                    className="text-slate-500 hover:text-primary inline-flex items-center gap-1 uppercase tracking-wider transition-colors"
                                                    aria-label={`View analytics for ${r.title}`}
                                                >
                                                    <BarChart2 className="h-4 w-4" />
                                                </button>
                                            )}
                                            <a
                                                href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-primary hover:text-orange-700 inline-flex items-center gap-1 uppercase tracking-wider transition-colors"
                                                aria-label={`View channel ${r.title} on YouTube`}
                                            >
                                                View <ArrowRight className="h-3 w-3" />
                                            </a>
                                        </div>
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

                            <div className="mt-3 flex gap-2">
                                {onViewAnalytics && (
                                    <button
                                        onClick={() => onViewAnalytics(r)}
                                        className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-xs font-bold text-slate-600 uppercase tracking-wider hover:bg-slate-200 transition-colors"
                                    >
                                        <BarChart2 className="h-3 w-3" /> Analytics
                                    </button>
                                )}
                                <a
                                    href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-xs font-bold text-primary uppercase tracking-wider hover:bg-orange-50 transition-colors"
                                >
                                    View Channel <ArrowRight className="h-3 w-3" />
                                </a>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Pagination */}
            {(hasNextPage || hasPrevPage) && (
                <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between sm:px-6">
                    <div className="flex flex-1 justify-between sm:justify-end gap-3">
                        <button
                            onClick={onPrevPage}
                            disabled={!hasPrevPage || isLoading}
                            className={`relative inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 ${(!hasPrevPage || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Previous
                        </button>
                        <button
                            onClick={onNextPage}
                            disabled={!hasNextPage || isLoading}
                            className={`relative inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 ${(!hasNextPage || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Next
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
