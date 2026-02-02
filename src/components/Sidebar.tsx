
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';

export default function Sidebar() {
    const { signOut, user, profile } = useAuth();
    const navigate = useNavigate();
    const displayName = profile?.full_name || 'User';
    const email = user?.email || '';

    const navItems = [
        { name: 'DASHBOARD', to: '/dashboard', icon: LayoutDashboard },
        { name: 'HISTORY', to: '/dashboard/history', icon: FileText },
        { name: 'SETTINGS', to: '/dashboard/settings', icon: Settings },
    ];

    return (
        <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex h-screen w-64 flex-col border-r border-white/10 bg-black/20 backdrop-blur-xl font-sans"
        >
            <div className="flex items-center border-b border-white/10 h-16 px-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold text-lg">M</span>
                    </div>
                    <h1 className="text-sm font-bold text-white tracking-tight">
                        Mwebs Discovery
                    </h1>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors rounded-lg mb-1 ${isActive
                                ? 'bg-primary/20 text-primary border border-primary/20 shadow-[inset_0_0_10px_rgba(249,115,22,0.1)]'
                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                            }`
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </NavLink>
                ))}
            </div>

            <div className="border-t border-white/10 p-4 bg-transparent">
                <div className="mb-4 flex items-center gap-3 p-2 rounded-lg border border-white/10 bg-white/5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold shadow-lg">
                        {displayName[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-bold text-white">{displayName}</p>
                        <p className="truncate text-xs text-slate-400">{email}</p>
                    </div>
                </div>
                <button
                    onClick={async () => {
                        navigate('/');
                        await signOut();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-bold text-slate-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition-all uppercase"
                >
                    <LogOut className="h-3 w-3" />
                    SIGN OUT
                </button>
            </div>
        </motion.div>
    );
}
