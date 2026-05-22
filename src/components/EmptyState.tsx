import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
    title?: string;
    description?: string;
    onReset?: () => void;
}

export function EmptyState({ title = "No results found", description = "Try adjusting your filters or search terms.", onReset }: EmptyStateProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 px-4 text-center glass-panel rounded-xl border-dashed border-2 border-slate-300 bg-slate-50/50"
        >
            <div className="bg-slate-100 p-4 rounded-full mb-4">
                <SearchX className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-6">{description}</p>
            {onReset && (
                <button
                    type="button"
                    aria-label="Clear all filters and reset search"
                    onClick={onReset}
                    className="text-sm font-bold text-primary hover:text-orange-700 hover:underline transition-colors uppercase tracking-wide rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                >
                    Clear all filters
                </button>
            )}
        </motion.div>
    );
}
