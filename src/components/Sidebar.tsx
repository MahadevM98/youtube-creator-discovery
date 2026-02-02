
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
            className="flex h-screen w-64 flex-col border-r border-border bg-white font-sans"
        >
            <div className="flex items-center border-b border-border h-16 px-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent animate-pulse"></div>
                    <h1 className="text-xs font-bold text-white tracking-widest uppercase">
                        MWEBS DISCOVERY
                    </h1>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-0 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors border-l-4 ${isActive
                                ? 'border-primary bg-primary/5 text-primary'
                                : 'border-transparent text-muted hover:text-secondary hover:bg-surface'
                            }`
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </NavLink>
                ))}
            </div>

            <div className="border-t border-border p-6 bg-white">
                <div className="mb-6">
                    <p className="text-[10px] text-muted uppercase tracking-widest mb-1 font-bold">Signed in as</p>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold">
                            {displayName[0]?.toUpperCase()}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="truncate text-sm font-bold text-secondary">{displayName}</p>
                            <p className="truncate text-xs text-muted">{email}</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={async () => {
                        navigate('/');
                        await signOut();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-bold text-muted hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all uppercase"
                >
                    <LogOut className="h-3 w-3" />
                    SIGN OUT
                </button>
            </div>
        </motion.div>
    );
}
