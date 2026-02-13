
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, LogOut, Settings, X, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion, type Variants } from 'framer-motion';

interface SidebarProps {
    className?: string;
    onClose?: () => void;
    isMobile?: boolean;
}

export default function Sidebar({ className = '', onClose, isMobile = false }: SidebarProps) {
    const { signOut, user, profile } = useAuth();
    const navigate = useNavigate();
    const displayName = profile?.full_name || 'User';
    const email = user?.email || '';

    const navItems = [
        { name: 'DASHBOARD', to: '/dashboard', icon: LayoutDashboard },
        { name: 'HISTORY', to: '/dashboard/history', icon: FileText },
        { name: 'SETTINGS', to: '/dashboard/settings', icon: Settings },
        { name: 'API GUIDE', to: '/dashboard/settings/youtube-api-guide', icon: Key },
    ];

    const desktopVariants: Variants = {
        initial: { x: -20, opacity: 0 },
        animate: { x: 0, opacity: 1 }
    };

    return (
        <motion.div
            initial={isMobile ? undefined : "initial"}
            animate={isMobile ? undefined : "animate"}
            variants={isMobile ? undefined : desktopVariants}
            className={`flex h-full w-64 flex-col border-r border-slate-200 bg-white font-sans ${className}`}
        >
            <div className="flex items-center justify-between border-b border-slate-200 h-16 px-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                        <span className="text-primary font-bold text-lg">M</span>
                    </div>
                    <h1 className="text-sm font-bold text-slate-900 tracking-tight">
                        Mwebs Discovery
                    </h1>
                </div>
                {isMobile && onClose && (
                    <button onClick={onClose} aria-label="Close sidebar" className="p-1 text-slate-400 hover:text-slate-600">
                        <X className="h-5 w-5" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        end={item.to === '/dashboard'}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `relative flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
                                isActive ? 'text-orange-600' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-orange-50 border border-orange-200 rounded-lg"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-3">
                                    <item.icon className="h-4 w-4" />
                                    {item.name}
                                </span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>

            <div className="border-t border-slate-200 p-4 bg-transparent">
                <div className="mb-4 flex items-center gap-3 p-2 rounded-lg border border-slate-200 bg-slate-50">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold shadow-lg">
                        {displayName[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-bold text-slate-900">{displayName}</p>
                        <p className="truncate text-xs text-slate-500">{email}</p>
                    </div>
                </div>
                <button
                    onClick={async () => {
                        navigate('/');
                        await signOut();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-500 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-all uppercase"
                >
                    <LogOut className="h-3 w-3" />
                    SIGN OUT
                </button>
            </div>
        </motion.div>
    );
}
