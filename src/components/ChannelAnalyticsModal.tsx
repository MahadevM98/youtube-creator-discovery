import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { YouTubeChannel } from '../services/youtube';
import { scaleIn } from '../lib/animations';
import { ChannelDetails } from './ChannelDetails';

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

                        <ChannelDetails channel={channel} isLoading={isLoading} />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
