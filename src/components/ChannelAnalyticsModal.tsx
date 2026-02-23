import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Video, Eye, Globe, Calendar, Tag, ExternalLink } from 'lucide-react';
import type { YouTubeChannel } from '../services/youtube';
import { scaleIn } from '../lib/animations';

interface ChannelAnalyticsModalProps {
    isOpen: boolean;
    onClose: () => void;
    channel: YouTubeChannel | null;
    isLoading: boolean;
}

export function ChannelAnalyticsModal({ isOpen, onClose, channel, isLoading }: ChannelAnalyticsModalProps) {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (typeof document !== 'undefined') {
            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'unset';
            }
            return () => {
                document.body.style.overflow = 'unset';
            };
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const bannerUrl = channel?.brandingSettings?.image?.bannerExternalUrl;
    const keywords = channel?.brandingSettings?.channel?.keywords?.split(' ').map(k => k.replace(/"/g, '')) || [];
    const topics = channel?.topicDetails?.topicCategories?.map(url => url.split('/').pop()) || [];

    // Format numbers
    const formatNumber = (num: string | undefined) => {
        if (!num) return '0';
        return parseInt(num).toLocaleString();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                        aria-hidden="true"
                    />

                    <motion.div
                        variants={scaleIn}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="relative flex flex-col w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-slate-500 hover:text-slate-900 transition-colors shadow-sm backdrop-blur-sm"
                            aria-label="Close modal"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {isLoading ? (
                            <div className="flex items-center justify-center h-96">
                                <div className="flex flex-col items-center gap-4">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                                    <p className="text-sm font-medium text-slate-500">Fetching Channel Analytics...</p>
                                </div>
                            </div>
                        ) : channel ? (
                            <div className="flex flex-col h-full overflow-y-auto custom-scrollbar">
                                {/* Header / Banner */}
                                <div className="relative w-full aspect-[6/1] sm:aspect-[6/1] bg-slate-100">
                                    {bannerUrl ? (
                                        <img
                                            src={bannerUrl}
                                            alt="Channel Banner"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center text-slate-400 text-sm">
                                            No Banner Available
                                        </div>
                                    )}
                                    <div className="absolute -bottom-12 left-6 md:left-10">
                                        <div className="p-1 bg-white rounded-2xl shadow-lg inline-block">
                                            <img
                                                src={channel.thumbnailUrl}
                                                alt={channel.title}
                                                className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover border border-slate-100 bg-white"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Content Body */}
                                <div className="px-6 md:px-10 pt-16 pb-10 space-y-8">

                                    {/* Title & Basic Info */}
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                        <div>
                                            <h2 id="modal-title" className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center gap-2">
                                                {channel.title}
                                                <a
                                                    href={`https://www.youtube.com/${channel.customUrl || 'channel/' + channel.id}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-slate-400 hover:text-primary transition-colors"
                                                    aria-label="View on YouTube"
                                                >
                                                    <ExternalLink className="h-5 w-5" />
                                                </a>
                                            </h2>
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 mt-2">
                                                {channel.customUrl && (
                                                    <span className="font-medium text-slate-700">{channel.customUrl}</span>
                                                )}
                                                {channel.country && (
                                                    <span className="flex items-center gap-1">
                                                        <Globe className="h-3.5 w-3.5" /> {channel.country}
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    Joined {new Date(channel.publishedAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
                                            <div className="text-teal-600 bg-teal-50 p-2 rounded-lg mb-2">
                                                <Users className="h-5 w-5" />
                                            </div>
                                            <div className="text-2xl font-bold text-slate-900">
                                                {formatNumber(channel.statistics?.subscriberCount)}
                                            </div>
                                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subscribers</div>
                                        </div>
                                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
                                            <div className="text-purple-600 bg-purple-50 p-2 rounded-lg mb-2">
                                                <Video className="h-5 w-5" />
                                            </div>
                                            <div className="text-2xl font-bold text-slate-900">
                                                {formatNumber(channel.statistics?.videoCount)}
                                            </div>
                                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Videos</div>
                                        </div>
                                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
                                            <div className="text-blue-600 bg-blue-50 p-2 rounded-lg mb-2">
                                                <Eye className="h-5 w-5" />
                                            </div>
                                            <div className="text-2xl font-bold text-slate-900">
                                                {formatNumber(channel.statistics?.viewCount)}
                                            </div>
                                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Views</div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="space-y-3">
                                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">About</h3>
                                        <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                            {channel.description || 'No description available.'}
                                        </p>
                                    </div>

                                    {/* Topics & Keywords */}
                                    {(topics.length > 0 || keywords.length > 0) && (
                                        <div className="space-y-4 pt-4 border-t border-slate-100">
                                            {topics.length > 0 && (
                                                <div className="space-y-2">
                                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wide flex items-center gap-2">
                                                        <Tag className="h-3 w-3" /> Topics
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2">
                                                        {topics.map(topic => (
                                                            <span key={topic} className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full border border-indigo-100">
                                                                {topic}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {keywords.length > 0 && (
                                                <div className="space-y-2">
                                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wide flex items-center gap-2">
                                                        <Tag className="h-3 w-3" /> Keywords
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2">
                                                        {keywords.slice(0, 20).map((keyword, i) => (
                                                            <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full border border-slate-200">
                                                                {keyword}
                                                            </span>
                                                        ))}
                                                        {keywords.length > 20 && (
                                                            <span className="px-2.5 py-1 text-slate-400 text-xs font-medium">
                                                                +{keywords.length - 20} more
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="p-10 text-center text-slate-500">
                                Failed to load channel data.
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
