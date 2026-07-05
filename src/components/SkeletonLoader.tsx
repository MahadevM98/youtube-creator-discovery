export function SkeletonLoader() {
    return (
        <div
            className="glass-panel rounded-xl overflow-hidden animate-pulse"
            role="status"
            aria-label="Loading search results"
        >
             {/* Header */}
            <div className="border-b border-slate-200 bg-slate-50 px-4 md:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="h-5 w-32 bg-slate-200 rounded"></div>
                <div className="h-8 w-24 bg-slate-200 rounded"></div>
            </div>

            {/* Desktop Table Skeleton */}
            <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            {[1, 2, 3, 4, 5].map((i) => (
                                <th key={i} className="px-6 py-4">
                                    <div className="h-4 w-20 bg-slate-200 rounded"></div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <tr key={i}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 rounded-lg bg-slate-200"></div>
                                        <div className="ml-4 space-y-2">
                                            <div className="h-4 w-32 bg-slate-200 rounded"></div>
                                            <div className="h-3 w-24 bg-slate-200 rounded"></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4"><div className="h-4 w-16 bg-slate-200 rounded"></div></td>
                                <td className="px-6 py-4"><div className="h-4 w-16 bg-slate-200 rounded"></div></td>
                                <td className="px-6 py-4"><div className="h-4 w-12 bg-slate-200 rounded"></div></td>
                                <td className="px-6 py-4"><div className="h-4 w-16 bg-slate-200 rounded ml-auto"></div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

             {/* Mobile Card Skeleton */}
             <div className="md:hidden divide-y divide-slate-200 bg-white">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 space-y-4">
                        <div className="flex items-start gap-4">
                             <div className="h-12 w-12 rounded-lg bg-slate-200 flex-shrink-0"></div>
                             <div className="flex-1 space-y-2">
                                 <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
                                 <div className="h-3 w-1/2 bg-slate-200 rounded"></div>
                             </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100">
                             <div className="h-8 bg-slate-200 rounded"></div>
                             <div className="h-8 bg-slate-200 rounded"></div>
                             <div className="h-8 bg-slate-200 rounded"></div>
                        </div>
                        <div className="h-10 w-full bg-slate-200 rounded-lg"></div>
                    </div>
                ))}
             </div>
        </div>
    );
}
