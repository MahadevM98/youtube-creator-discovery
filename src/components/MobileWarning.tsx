```javascript
import { useState } from 'react';
import { Laptop, X } from 'lucide-react';

export default function MobileWarning() {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[60] bg-secondary/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center md:hidden">
            <button 
                onClick={() => setIsVisible(false)}
                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white"
            >
                <X className="h-6 w-6" />
            </button>

            <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Laptop className="h-8 w-8 text-accent animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-4">Desktop Optimization</h2>
            
            <p className="text-slate-400 max-w-xs leading-relaxed mb-8">
                This website is optimized for use on PC or Laptop. The experience may be degraded on smaller screens.
            </p>
            
            <button
                onClick={() => setIsVisible(false)}
                className="bg-accent text-black font-bold py-3 px-8 rounded-lg text-sm uppercase tracking-wider hover:bg-white transition-colors"
            >
                Continue Anyway
            </button>
        </div>
    );
}
```
