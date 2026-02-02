
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
    return (
        <div className="flex h-screen text-foreground font-sans bg-slate-50">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                <div className="container mx-auto max-w-7xl p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
