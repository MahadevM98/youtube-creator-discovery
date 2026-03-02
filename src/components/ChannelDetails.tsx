import { Users, Video, Eye, Globe, Calendar, Tag, ExternalLink, Activity, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { YouTubeChannel } from '../services/youtube';
import { YouTubeService } from '../services/youtube';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface ChannelDetailsProps {
    channel: YouTubeChannel | null;
    isLoading: boolean;
}

export function ChannelDetails({ channel, isLoading }: ChannelDetailsProps) {
    const { user } = useAuth();
    const [engagementRate, setEngagementRate] = useState<number | null>(null);
    const [isCalculatingEngagement, setIsCalculatingEngagement] = useState(false);

    const [similarChannels, setSimilarChannels] = useState<YouTubeChannel[]>([]);
    const [isLoadingSimilar, setIsLoadingSimilar] = useState(false);

    const [historicalGrowth, setHistoricalGrowth] = useState<number | null>(null);

    useEffect(() => {
        if (!channel || !user) return;

        // Reset state on new channel
        setEngagementRate(null);
        setSimilarChannels([]);

        // Fetch historical context
        const fetchHistory = async () => {
            const { data } = await supabase
                .from('channel_history')
                .select('subscriber_count, created_at')
                .eq('channel_id', channel.id)
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(2); // Get current and previous

            if (data && data.length > 1) {
                const currentParams = parseInt(channel.statistics?.subscriberCount || '0');
                const previousSubs = data[1].subscriber_count;

                if (previousSubs && currentParams > 0) {
                    const diff = currentParams - previousSubs;
                    setHistoricalGrowth(diff);
                }
            } else {
                setHistoricalGrowth(null);
            }
        };

        fetchHistory();
    }, [channel, user]);

    const handleCalculateEngagement = async () => {
        if (!channel || !user) return;
        setIsCalculatingEngagement(true);
        try {
            // In a real app we'd pass the key from context or a hook, but here we can re-fetch it or assume it's available.
            // For simplicity, we'll re-fetch the user's API key.
            const { data } = await supabase.from('api_keys').select('key_value').eq('user_id', user.id).single();
            if (data?.key_value) {
                const service = new YouTubeService(data.key_value);
                const rate = await service.estimateEngagementRate(channel.id);
                setEngagementRate(rate);
            }
        } catch (error) {
            console.error('Failed to calculate engagement', error);
        } finally {
            setIsCalculatingEngagement(false);
        }
    };

    const handleFindSimilar = async () => {
        if (!channel || !user) return;
        setIsLoadingSimilar(true);
        try {
            const { data } = await supabase.from('api_keys').select('key_value').eq('user_id', user.id).single();
            if (data?.key_value) {
                const service = new YouTubeService(data.key_value);
                const similar = await service.getSimilarChannels(channel.id, 3);
                setSimilarChannels(similar);
            }
        } catch (error) {
            console.error('Failed to find similar channels', error);
        } finally {
            setIsLoadingSimilar(false);
        }
    };
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="text-sm font-medium text-slate-500">Fetching Channel Analytics...</p>
                </div>
            </div>
        );
    }

    if (!channel) {
        return (
            <div className="p-10 text-center text-slate-500">
                Failed to load channel data.
            </div>
        );
    }

    const bannerUrl = channel.brandingSettings?.image?.bannerExternalUrl;
    const keywords = channel.brandingSettings?.channel?.keywords?.split(' ').map(k => k.replace(/"/g, '')) || [];
    const topics = channel.topicDetails?.topicCategories?.map(url => url.split('/').pop()) || [];

    // Format numbers
    const formatNumber = (num: string | undefined) => {
        if (!num) return '0';
        return parseInt(num).toLocaleString();
    };

    return (
        <div className="flex flex-col h-full overflow-y-auto custom-scrollbar bg-white">
            {/* Header / Banner */}
            <div className="relative w-full aspect-[6/1] sm:aspect-[6/1] bg-slate-100 shrink-0">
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
                                rel="noopener noreferrer"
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
                        <div className="text-2xl font-bold text-slate-900 flex flex-col items-center">
                            <span>{formatNumber(channel.statistics?.subscriberCount)}</span>
                            {historicalGrowth !== null && (
                                <span className={`text-xs mt-1 flex items-center font-medium ${historicalGrowth >= 0 ? 'text-teal-600' : 'text-red-500'}`}>
                                    {historicalGrowth >= 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                                    {Math.abs(historicalGrowth).toLocaleString()} since last search
                                </span>
                            )}
                        </div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">Subscribers</div>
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

                {/* Advanced Metrics */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Advanced Metrics</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center text-center">
                            <div className="text-xl font-bold text-slate-900 mb-1">
                                {channel.statistics?.viewCount && channel.statistics?.videoCount && parseInt(channel.statistics.videoCount) > 0
                                    ? formatNumber(Math.round(parseInt(channel.statistics.viewCount) / parseInt(channel.statistics.videoCount)).toString())
                                    : 'N/A'}
                            </div>
                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Views/Video</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center text-center">
                            <div className="text-xl font-bold text-slate-900 mb-1">
                                {channel.statistics?.subscriberCount && channel.statistics?.videoCount && parseInt(channel.statistics.videoCount) > 0
                                    ? formatNumber(Math.round(parseInt(channel.statistics.subscriberCount) / parseInt(channel.statistics.videoCount)).toString())
                                    : 'N/A'}
                            </div>
                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Subs/Video</div>
                        </div>
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg flex flex-col justify-center text-center relative overflow-hidden group">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-1/4 -translate-y-1/4 transition-transform group-hover:scale-110">
                                <Activity className="w-16 h-16 text-white" />
                            </div>

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div className="mb-2">
                                    {engagementRate !== null ? (
                                        <div className="text-2xl font-bold text-white mb-1">
                                            {engagementRate}%
                                        </div>
                                    ) : (
                                        <div className="text-slate-400 text-sm mb-1 italic">Not Calculated</div>
                                    )}
                                    <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-center gap-1">
                                        <Activity className="h-3.5 w-3.5 text-teal-400" /> Deep Engagement
                                    </div>
                                </div>

                                {engagementRate === null && (
                                    <button
                                        onClick={handleCalculateEngagement}
                                        disabled={isCalculatingEngagement}
                                        className="mt-2 w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-colors border border-white/10 flex items-center justify-center disabled:opacity-50"
                                    >
                                        {isCalculatingEngagement ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : null}
                                        Calculate Now
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">About</h3>
                    <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                        {channel.description || 'No description available.'}
                    </p>
                </div>

                {/* Topics & Keywords (Content Strategy) */}
                {(topics.length > 0 || keywords.length > 0) && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                            <Tag className="h-4 w-4 text-indigo-500" /> Content Strategy Profile
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {topics.length > 0 && (
                                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                                    <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider mb-3">Primary Niches</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {topics.map(topic => (
                                            <span key={topic} className="px-3 py-1.5 bg-white text-indigo-700 text-sm font-medium rounded-lg border border-indigo-200 shadow-sm">
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {keywords.length > 0 && (
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Top Keywords</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {keywords.slice(0, 15).map((keyword, i) => (
                                            <span key={i} className="px-2.5 py-1 bg-white text-slate-600 text-xs font-medium rounded-md border border-slate-200 shadow-sm">
                                                {keyword}
                                            </span>
                                        ))}
                                        {keywords.length > 15 && (
                                            <span className="px-2.5 py-1 text-slate-400 text-xs font-medium italic">
                                                +{keywords.length - 15} more
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Similar Channels Section */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                            <Users className="h-4 w-4 text-orange-500" /> Similar Creators
                        </h3>
                        {similarChannels.length === 0 && (
                            <button
                                onClick={handleFindSimilar}
                                disabled={isLoadingSimilar}
                                className="text-xs font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors flex items-center disabled:opacity-50"
                            >
                                {isLoadingSimilar ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : 'Find Similar'}
                            </button>
                        )}
                    </div>

                    {similarChannels.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {similarChannels.map(sim => (
                                <a
                                    key={sim.id}
                                    href={`https://www.youtube.com/${sim.customUrl || 'channel/' + sim.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center group block"
                                >
                                    <img src={sim.thumbnailUrl} alt={sim.title} className="w-16 h-16 rounded-full mb-3 shadow-inner" />
                                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-1">{sim.title}</h4>
                                    <p className="text-xs text-slate-500 mt-1">{formatNumber(sim.statistics?.subscriberCount)} subs</p>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
