import { useEffect, useState, useCallback } from 'react';
import { categories } from '../data/categories';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import SEO from '../components/SEO';
import { sanitizeForCsv } from '../lib/security';
import { Download, Search, Activity, Inbox } from 'lucide-react';
import Papa from 'papaparse';

interface SearchRecord {
    id: string;
    keywords: string[];
    country: string;
    min_subs: number | null;
    max_subs: number | null;
    language?: string | null;
    category?: string | null;
    created_at: string;
}

interface ChannelHistoryRecord {
    id: string;
    channel_id: string;
    channel_title: string;
    subscriber_count: number | null;
    video_count: number | null;
    view_count: number | null;
    created_at: string;
}

type TabType = 'lookup' | 'discovery';

export default function HistoryPage() {
    const { user, profile } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('lookup');

    const [channelHistory, setChannelHistory] = useState<ChannelHistoryRecord[]>([]);
    const [loadingLookup, setLoadingLookup] = useState(true);

    const [discoveryHistory, setDiscoveryHistory] = useState<SearchRecord[]>([]);
    const [loadingDiscovery, setLoadingDiscovery] = useState(true);
    const [exportingId, setExportingId] = useState<string | null>(null);

    const fetchChannelHistory = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from('channel_history')
                .select('*')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setChannelHistory(data || []);
        } catch (error: unknown) {
            console.error('Error fetching channel history:', error);
        } finally {
            setLoadingLookup(false);
        }
    }, [user]);

    const fetchDiscoveryHistory = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from('searches')
                .select('*')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setDiscoveryHistory(data || []);
        } catch (error: unknown) {
            console.error('Error fetching searches:', error);
        } finally {
            setLoadingDiscovery(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            fetchChannelHistory();
            fetchDiscoveryHistory();
        }
    }, [user, fetchChannelHistory, fetchDiscoveryHistory]);

    const handleDownload = async (searchId: string, date: string) => {
        setExportingId(searchId);
        try {
            const { data, error } = await supabase
                .from('search_results')
                .select('channel_name, channel_url, subscriber_count, video_count, country, description, published_at')
                .eq('search_id', searchId);

            if (error) throw error;

            if (!data || data.length === 0) {
                alert('No results found for this search.');
                return;
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const rows = data.map((r: any) => ({
                Channel: sanitizeForCsv(r.channel_name),
                URL: sanitizeForCsv(r.channel_url),
                Subscribers: sanitizeForCsv(r.subscriber_count),
                Videos: sanitizeForCsv(r.video_count),
                Country: sanitizeForCsv(r.country),
                Description: sanitizeForCsv(r.description)
            }));

            const csv = Papa.unparse(rows);
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `search_results_${date.split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (error: unknown) {
            console.error('Error exporting:', error);
            alert('Failed to download CSV.');
        } finally {
            setExportingId(null);
        }
    };

    const formatNumber = (num: number | null) => {
        if (!num) return '–';
        return num.toLocaleString();
    };

    if (!profile?.is_active) {
        return (
            <div className="space-y-4">
                <SEO title="History" />
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">History</h2>
                <ActivationPlaceholder />
            </div>
        );
    }

    const EmptyHistory = ({ message }: { message: string }) => (
        <div className="py-16 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Inbox className="h-5 w-5 text-slate-400" />
            </div>
            <p className="text-sm text-slate-500">{message}</p>
        </div>
    );

    return (
        <div className="space-y-6 pb-10">
            <SEO title="History" />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">History</h2>
                    <p className="text-sm text-slate-500 mt-1">Your past channel lookups and discovery searches</p>
                </div>

                {/* Tab pills */}
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('lookup')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'lookup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Activity className="h-4 w-4" />
                        Lookups
                    </button>
                    <button
                        onClick={() => setActiveTab('discovery')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'discovery' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Search className="h-4 w-4" />
                        Searches
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {activeTab === 'lookup' && (
                    <>
                        {loadingLookup ? (
                            <div className="p-8 text-center text-sm text-slate-400">Loading…</div>
                        ) : channelHistory.length === 0 ? (
                            <EmptyHistory message="No channels analyzed yet. Use Channel Lookup to get started." />
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-slate-100">
                                    <thead>
                                        <tr className="bg-slate-50">
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500">Channel</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500">Date</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500">Subscribers</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500">Views</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {channelHistory.map((record) => (
                                            <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-3.5 whitespace-nowrap">
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-800">{record.channel_title}</p>
                                                        <p className="text-xs text-slate-400 font-mono">{record.channel_id}</p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500">
                                                    {new Date(record.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-right text-sm font-medium text-slate-700">
                                                    {formatNumber(record.subscriber_count)}
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-right text-sm text-slate-500">
                                                    {formatNumber(record.view_count)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'discovery' && (
                    <>
                        {loadingDiscovery ? (
                            <div className="p-8 text-center text-sm text-slate-400">Loading…</div>
                        ) : discoveryHistory.length === 0 ? (
                            <EmptyHistory message="No searches yet. Use the Dashboard to discover creators." />
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-slate-100">
                                    <thead>
                                        <tr className="bg-slate-50">
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500">Keywords</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500">Filters</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500">Date</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500">Export</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {discoveryHistory.map((search) => (
                                            <tr key={search.id} className="hover:bg-slate-50 transition-colors">
                                                <td className="px-6 py-3.5 whitespace-nowrap">
                                                    <div className="flex flex-wrap gap-1">
                                                        {search.keywords.map((k, i) => (
                                                            <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                                                {k}
                                                            </span>
                                                        ))}
                                                    </div>
                                                    {search.category && (
                                                        <span className="text-xs text-orange-600 mt-1 block">
                                                            {categories.find((c: { id: string, name: string }) => c.id === search.category)?.name || search.category}
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500">
                                                    <div className="flex flex-col gap-0.5 text-xs">
                                                        <span>{search.country === 'ALL' ? 'Global' : search.country}</span>
                                                        {search.min_subs && <span>{search.min_subs.toLocaleString()}+ subs</span>}
                                                        {search.max_subs && <span>≤ {search.max_subs.toLocaleString()} subs</span>}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500">
                                                    {new Date(search.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-3.5 whitespace-nowrap text-right">
                                                    <button
                                                        onClick={() => handleDownload(search.id, search.created_at)}
                                                        disabled={exportingId === search.id}
                                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700 disabled:opacity-50 transition-colors"
                                                    >
                                                        {exportingId === search.id ? 'Preparing…' : <><Download className="h-3.5 w-3.5" /> CSV</>}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
