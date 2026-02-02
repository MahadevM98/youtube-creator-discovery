import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { Download, Calendar } from 'lucide-react';
import Papa from 'papaparse';

interface SearchRecord {
    id: string;
    keywords: string[];
    country: string;
    min_subs: number | null;
    max_subs: number | null;
    language?: string | null;
    created_at: string;
}

export default function HistoryPage() {
    const { user, profile } = useAuth();
    const [searches, setSearches] = useState<SearchRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [exportingId, setExportingId] = useState<string | null>(null);

    useEffect(() => {
        if (user) fetchSearches();
    }, [user]);

    const fetchSearches = async () => {
        try {
            const { data, error } = await supabase
                .from('searches')
                .select('*')
                .eq('user_id', user?.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setSearches(data || []);
        } catch (error) {
            console.error('Error fetching searches:', error);
        } finally {
            setLoading(false);
        }
    };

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

            const rows = data.map((r: any) => ({
                Channel: r.channel_name,
                URL: r.channel_url,
                Subscribers: r.subscriber_count,
                Videos: r.video_count,
                Country: r.country,
                Description: r.description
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

        } catch (error: any) {
            console.error('Error exporting:', error);
            alert('Failed to download CSV.');
        } finally {
            setExportingId(null);
        }
    };

    if (!profile?.is_active) {
        return (
            <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Search History</h2>
                <ActivationPlaceholder />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight text-secondary uppercase border-l-2 border-accent pl-3">Search History</h2>

            <div className="border border-border bg-white shadow-none overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading history...</div>
                ) : searches.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No past searches found.</div>
                ) : (

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border">
                            <thead className="bg-white">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-[10px] font-bold text-muted uppercase tracking-widest">Date</th>
                                    <th scope="col" className="px-6 py-3 text-left text-[10px] font-bold text-muted uppercase tracking-widest">Keywords</th>
                                    <th scope="col" className="px-6 py-3 text-left text-[10px] font-bold text-muted uppercase tracking-widest">Country</th>
                                    <th scope="col" className="px-6 py-3 text-left text-[10px] font-bold text-muted uppercase tracking-widest">Filters</th>
                                    <th scope="col" className="px-6 py-3 text-right text-[10px] font-bold text-muted uppercase tracking-widest">Actions</th>
                                </tr>
                            </thead >
                            <tbody className="bg-white divide-y divide-border font-mono">
                                {searches.map((search) => (
                                    <tr key={search.id} className="hover:bg-accent/5 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-xs text-secondary">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-muted group-hover:text-accent transition-colors" />
                                                {new Date(search.created_at).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-xs font-bold text-secondary uppercase group-hover:text-accent transition-colors">
                                            <div className="truncate max-w-xs">{search.keywords.join(', ')}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-xs text-neutral-400 uppercase">
                                            {search.country}
                                            {search.language && <span className="ml-2 text-[10px] text-muted border border-border px-1 rounded">{search.language.toUpperCase()}</span>}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-xs text-muted">
                                            {search.min_subs ? `> ${search.min_subs.toLocaleString()}` : ''}
                                            {search.min_subs && search.max_subs ? ' / ' : ''}
                                            {search.max_subs ? `< ${search.max_subs.toLocaleString()}` : ''}
                                            {!search.min_subs && !search.max_subs && '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleDownload(search.id, search.created_at)}
                                                disabled={exportingId === search.id}
                                                className="inline-flex items-center gap-1.5 text-accent hover:text-secondary disabled:opacity-50 uppercase tracking-wider text-xs font-bold border border-accent/20 px-3 py-1 hover:bg-accent hover:text-black transition-all"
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
