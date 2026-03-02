
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, LogOut, Settings, X, Search } from 'lucide-react';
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
        { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
        { name: 'Channel Lookup', to: '/dashboard/analysis', icon: Search },
        { name: 'History', to: '/dashboard/history', icon: FileText },
        { name: 'Settings', to: '/dashboard/settings', icon: Settings },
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
            className={`flex h-full w-64 flex-col bg-white font-sans ${className}`}
        >
            <div className="flex items-center gap-3 h-16 px-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-sm">
                    <span className="text-white font-bold text-sm">M</span>
                </div>
                <h1 className="text-sm font-semibold text-slate-800">
                    Mwebs Discovery
                </h1>
                {isMobile && onClose && (
                    <button onClick={onClose} aria-label="Close sidebar" className="ml-auto p-1 text-slate-400 hover:text-slate-600">
                        <X className="h-5 w-5" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        end={item.to === '/dashboard'}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `relative flex items-center gap-3 px-3 py-2.5 text-[13px] font-medium rounded-lg transition-colors ${isActive ? 'text-orange-600 bg-orange-50' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-orange-50 rounded-lg"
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

            <div className="p-4">
                <div className="mb-3 flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-50">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 text-white flex items-center justify-center text-xs font-semibold">
                        {displayName[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-medium text-slate-800">{displayName}</p>
                        <p className="truncate text-xs text-slate-400">{email}</p>
                    </div>
                </div>
                <button
                    onClick={async () => {
                        navigate('/');
                        await signOut();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                </button>
            </div>
        </motion.div>
    );
}
