
import { Laptop } from 'lucide-react';

export default function MobileWarning() {
    return (
        <div className="fixed inset-0 z-[60] bg-secondary flex flex-col items-center justify-center p-6 text-center md:hidden">
            <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Laptop className="h-8 w-8 text-accent animate-pulse" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">Desktop Optimization</h2>

            <p className="text-slate-400 max-w-xs leading-relaxed">
                This website is optimized for use on PC or Laptop.
            </p>

            <p className="mt-8 text-xs font-mono text-accent/50 uppercase tracking-widest">
                Please switch device
            </p>
        </div>
    );
}
