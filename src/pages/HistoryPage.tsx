import { useEffect, useState, useCallback } from 'react';
import { categories } from '../data/categories';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { sanitizeForCsv } from '../lib/security';
import { Download } from 'lucide-react';
import Papa from 'papaparse';
import SEO from '../components/SEO';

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

export default function HistoryPage() {
    const { user, profile } = useAuth();
    const [searches, setSearches] = useState<SearchRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [exportingId, setExportingId] = useState<string | null>(null);

    const fetchSearches = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from('searches')
                .select('*')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setSearches(data || []);
        } catch (error: unknown) {
            console.error('Error fetching searches:', error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        if (user) fetchSearches();
    }, [user, fetchSearches]);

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

    if (!profile?.is_active) {
        return (
            <div className="space-y-4">
                <SEO title="Search History" />
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Search History</h2>
                <ActivationPlaceholder />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <SEO title="Search History" />
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Search History</h2>

            <div className="glass-panel rounded-xl overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Loading history...</div>
                ) : searches.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">No past searches found.</div>
                ) : (

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Params</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Filters</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Date</th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Actions</th>
                                </tr>
                            </thead >
                            <tbody className="divide-y divide-slate-200 bg-white">
                                {searches.map((search) => (
                                    <tr key={search.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <div className="flex flex-wrap gap-1">
                                                    {search.keywords.map((k, i) => (
                                                        <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                                                            {k}
                                                        </span>
                                                    ))}
                                                </div>
                                                {search.category && (
                                                    <span className="text-xs text-primary font-medium mt-1">
                                                        Category: {categories.find(c => c.id === search.category)?.name || search.category}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="flex flex-col gap-1">
                                                <span>Region: {search.country === 'ALL' ? 'Global' : search.country}</span>
                                                {search.min_subs && <span>Min Subs: {search.min_subs.toLocaleString()}</span>}
                                                {search.max_subs && <span>Max Subs: {search.max_subs.toLocaleString()}</span>}
                                                {search.language && <span>Lang: {search.language}</span>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {new Date(search.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleDownload(search.id, search.created_at)}
                                                disabled={exportingId === search.id}
                                                className="inline-flex items-center gap-1.5 text-primary hover:text-orange-700 disabled:opacity-50 uppercase tracking-wider text-xs font-bold border border-primary/20 px-3 py-1 rounded-lg hover:bg-orange-50 transition-all"
                                            >
                                                {exportingId === search.id ? 'Preparing...' : <><Download className="h-3 w-3" /> CSV</>}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table >
                    </div >
                )
                }
            </div >
        </div >
    );
}
