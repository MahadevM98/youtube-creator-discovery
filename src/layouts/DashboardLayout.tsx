
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen text-foreground font-sans bg-slate-50 overflow-hidden">
             {/* Mobile Sidebar (Drawer) */}
             <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
                        />
                        {/* Drawer */}
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 z-50 md:hidden h-full shadow-2xl"
                        >
                            <Sidebar isMobile onClose={() => setIsSidebarOpen(false)} />
                        </motion.div>
                    </>
                )}
             </AnimatePresence>

            {/* Desktop Sidebar */}
            <div className="hidden md:block h-full border-r border-slate-200 bg-white z-30 relative">
                <Sidebar />
            </div>

            <main className="flex-1 flex flex-col h-full overflow-hidden relative w-full">
                 {/* Mobile Header */}
                 <div className="md:hidden flex items-center justify-between h-16 px-4 bg-white border-b border-slate-200 shrink-0 z-20">
                    <div className="flex items-center gap-3">
                         <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                            aria-label="Open sidebar"
                         >
                             <Menu className="h-6 w-6" />
                         </button>
                         <span className="font-bold text-slate-900 tracking-tight">Mwebs Discovery</span>
                    </div>
                 </div>

                <div className="flex-1 overflow-auto w-full">
                    <div className="container mx-auto max-w-7xl p-4 md:p-8">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
}
