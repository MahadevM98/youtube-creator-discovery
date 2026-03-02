import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-50 py-12">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-sm">
                                <span className="text-white font-bold text-xs">M</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-800">Mwebs Discovery</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                            The fastest way to find YouTube creators for your influencer campaigns.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-slate-800 mb-4">Product</h4>
                        <ul className="space-y-2.5 text-xs text-slate-500">
                            <li><Link to="/" className="hover:text-orange-600 transition-colors">Home</Link></li>
                            <li><Link to="/pricing" className="hover:text-orange-600 transition-colors">Pricing</Link></li>
                            <li><Link to="/blog" className="hover:text-orange-600 transition-colors">Blog</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-slate-800 mb-4">Legal</h4>
                        <ul className="space-y-2.5 text-xs text-slate-500">
                            <li><Link to="/terms" className="hover:text-orange-600 transition-colors">Terms of service</Link></li>
                            <li><Link to="/privacy" className="hover:text-orange-600 transition-colors">Privacy policy</Link></li>
                            <li><Link to="/compliance" className="hover:text-orange-600 transition-colors">API compliance</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-slate-800 mb-4">Discover creators</h4>
                        <ul className="space-y-2.5 text-xs text-slate-500">
                            <li><Link to="/creators/niche/tech" className="hover:text-orange-600 transition-colors">Tech creators</Link></li>
                            <li><Link to="/creators/niche/gaming" className="hover:text-orange-600 transition-colors">Gaming creators</Link></li>
                            <li><Link to="/creators/location/united-states" className="hover:text-orange-600 transition-colors">US creators</Link></li>
                            <li><Link to="/creators/location/india" className="hover:text-orange-600 transition-colors">India creators</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                    <p>© {new Date().getFullYear()} Mwebs.io. All rights reserved.</p>
                    <div className="flex gap-5">
                        <a href="https://twitter.com/mwebsdiscovery" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 transition-colors" aria-label="Twitter">Twitter</a>
                        <a href="https://linkedin.com/company/mwebs" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 transition-colors" aria-label="LinkedIn">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
