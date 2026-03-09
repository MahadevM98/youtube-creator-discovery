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
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <motion.div variants={fadeInUp} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100">
                <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                        Results <span className="text-slate-400 font-normal">({results.length})</span>
                    </h3>
                    {hiddenCount > 0 && (
                        <p className="text-xs text-amber-600 mt-0.5">
                            {hiddenCount} previously saved channels hidden
                        </p>
                    )}
                </div>
                <button
                    onClick={onExportCSV}
                    className="flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
                >
                    <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
            </motion.div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-100">
                    <thead>
                        <tr className="bg-slate-50">
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-slate-500">Channel</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-slate-500">Subscribers</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-slate-500">Videos</th>
                            <th scope="col" className="px-5 py-3 text-left text-xs font-medium text-slate-500">Country</th>
                            <th scope="col" className="relative px-5 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {results.map((r) => {
                            const isTopTier = parseInt(r.statistics?.subscriberCount || '0') > 1000000;
                            return (
                                <motion.tr
                                    variants={fadeInUp}
                                    key={`desktop-${r.id}`}
                                    className={`hover:bg-slate-50 transition-colors group ${isTopTier ? 'bg-amber-50/50' : ''}`}
                                >
                                    <td className="px-5 py-3.5 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-9 w-9 flex-shrink-0 relative">
                                                <img loading="lazy" className={`h-9 w-9 rounded-full object-cover border ${isTopTier ? 'border-amber-300' : 'border-slate-200'} group-hover:border-orange-300 transition-colors`} src={r.thumbnailUrl} alt="" />
                                                {isTopTier && <div className="absolute -top-0.5 -right-0.5 bg-amber-500 text-white text-[7px] font-bold px-1 rounded-full">★</div>}
                                            </div>
                                            <div className="ml-3">
                                                <div className={`text-sm font-medium ${isTopTier ? 'text-amber-800' : 'text-slate-800'} group-hover:text-orange-600 transition-colors`}>
                                                    {r.title}
                                                </div>
                                                <div className="text-xs text-slate-400 truncate max-w-xs">{r.description?.slice(0, 50)}{r.description?.length > 50 ? '…' : ''}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 whitespace-nowrap">
                                        <div className="flex items-center gap-1.5 text-sm text-slate-700">
                                            <Users className="h-3 w-3 text-slate-400" />
                                            {parseInt(r.statistics?.subscriberCount || '0').toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 whitespace-nowrap">
                                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                            <Video className="h-3 w-3 text-slate-400" />
                                            {parseInt(r.statistics?.videoCount || '0').toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5 whitespace-nowrap">
                                        <span className="text-sm text-slate-500">
                                            {r.country || '–'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3.5 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {onViewAnalytics && (
                                                <button
                                                    onClick={() => onViewAnalytics(r)}
                                                    className="text-slate-400 hover:text-orange-500 transition-colors p-1 rounded"
                                                    aria-label={`Analytics for ${r.title}`}
                                                >
                                                    <BarChart2 className="h-4 w-4" />
                                                </button>
                                            )}
                                            <a
                                                href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm font-medium text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 transition-colors"
                                                aria-label={`View ${r.title} on YouTube`}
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

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-slate-100">
                {results.map((r) => {
                    const isTopTier = parseInt(r.statistics?.subscriberCount || '0') > 1000000;
                    return (
                        <motion.div
                            variants={fadeInUp}
                            key={`mobile-${r.id}`}
                            className={`p-4 ${isTopTier ? 'bg-amber-50/30' : ''}`}
                        >
                            <div className="flex items-start gap-3">
                                <div className="relative flex-shrink-0">
                                    <img
                                        loading="lazy"
                                        className={`h-10 w-10 rounded-full object-cover border ${isTopTier ? 'border-amber-300' : 'border-slate-200'}`}
                                        src={r.thumbnailUrl}
                                        alt=""
                                    />
                                    {isTopTier && <div className="absolute -top-0.5 -right-0.5 bg-amber-500 text-white text-[7px] font-bold px-1 rounded-full">★</div>}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className={`text-sm font-medium truncate ${isTopTier ? 'text-amber-800' : 'text-slate-800'}`}>
                                        {r.title}
                                    </h4>
                                    <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                                        {r.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 grid grid-cols-3 gap-2 py-2.5 border-y border-slate-100">
                                <div className="text-center">
                                    <div className="text-[10px] text-slate-400 mb-0.5">Subscribers</div>
                                    <div className="text-sm font-medium text-slate-700 flex items-center justify-center gap-1">
                                        <Users className="h-3 w-3 text-slate-400" />
                                        {parseInt(r.statistics?.subscriberCount || '0').toLocaleString()}
                                    </div>
                                </div>
                                <div className="text-center border-l border-slate-100">
                                    <div className="text-[10px] text-slate-400 mb-0.5">Videos</div>
                                    <div className="text-sm font-medium text-slate-500 flex items-center justify-center gap-1">
                                        <Video className="h-3 w-3 text-slate-400" />
                                        {parseInt(r.statistics?.videoCount || '0').toLocaleString()}
                                    </div>
                                </div>
                                <div className="text-center border-l border-slate-100">
                                    <div className="text-[10px] text-slate-400 mb-0.5">Country</div>
                                    <div className="text-sm font-medium text-slate-500">
                                        {r.country || '–'}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-3 flex gap-2">
                                {onViewAnalytics && (
                                    <button
                                        onClick={() => onViewAnalytics(r)}
                                        className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-slate-50 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                                    >
                                        <BarChart2 className="h-3 w-3" /> Analytics
                                    </button>
                                )}
                                <a
                                    href={`https://www.youtube.com/${r.customUrl || 'channel/' + r.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-slate-50 py-2 text-xs font-medium text-orange-600 hover:bg-orange-50 transition-colors"
                                >
                                    View channel <ArrowRight className="h-3 w-3" />
                                </a>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Pagination */}
            {(hasNextPage || hasPrevPage) && (
                <div className="border-t border-slate-100 px-5 py-3 flex items-center justify-end gap-2">
                    <button
                        onClick={onPrevPage}
                        disabled={!hasPrevPage || isLoading}
                        className={`inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors ${(!hasPrevPage || isLoading) ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                    </button>
                    <button
                        onClick={onNextPage}
                        disabled={!hasNextPage || isLoading}
                        className={`inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors ${(!hasNextPage || isLoading) ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </button>
                </div>
            )}
        </div>
    );
}
