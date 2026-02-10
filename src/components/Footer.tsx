import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-slate-50 py-12">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-200 text-slate-700">
                                <Terminal className="h-3 w-3" />
                            </div>
                            <span className="text-sm font-bold text-slate-900">Mwebs Discovery</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Professional infrastructure for influencer discovery and data management. Efficiency by design.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Product</h4>
                        <ul className="space-y-2 text-xs text-slate-500">
                            <li><Link to="/" className="hover:text-primary">Search Engine</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary">Pricing</Link></li>
                            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Legal</h4>
                        <ul className="space-y-2 text-xs text-slate-500">
                            <li><Link to="/terms" className="hover:text-primary">Terms & Conditions</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link to="/compliance" className="hover:text-primary">Data Usage & Compliance</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-4">Status</h4>
                        <ul className="space-y-2 text-xs text-slate-500">
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-sm"></div> Systems Operational</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-200 pt-8 flex justify-between items-center text-xs text-slate-500">
                    <p>© 2026 Mwebs.io. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="https://twitter.com/mwebsdiscovery" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900" aria-label="Twitter">Twitter</a>
                        <a href="https://linkedin.com/company/mwebs" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900" aria-label="LinkedIn">LinkedIn</a>
                        <a href="https://github.com/mwebs" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900" aria-label="GitHub">Github</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
