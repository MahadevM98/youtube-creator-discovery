
import { AlertTriangle, ExternalLink, Shield, CheckCircle } from 'lucide-react';

export default function ActivationPlaceholder() {
    return (
        <div className="rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
            <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 border border-blue-100">
                    <Shield className="h-8 w-8 text-primary" />
                </div>

                <h3 className="text-xl font-bold text-secondary">
                    Account Activation Required
                </h3>

                <p className="mt-2 text-sm text-muted max-w-md">
                    To access the full search engine and data extraction features, please complete your profile activation.
                </p>

                <div className="mt-8 w-full max-w-sm rounded-xl border border-border bg-surface p-6">
                    <div className="flex flex-col items-center justify-center gap-1 mb-6">
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-secondary">$49</span>
                            <span className="text-xs text-muted font-medium">/ 1st Mo</span>
                        </div>
                        <span className="text-xs text-muted font-medium">then $99/mo</span>
                    </div>

                    <div className="space-y-4 text-left">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                                <span className="text-sm text-secondary">Unlimited Searches</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                                <span className="text-sm text-secondary">Bulk CSV Export</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                                <span className="text-sm text-secondary">Real-time API Sync</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-border">
                            <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-2">
                                NEXT STEPS:
                            </p>
                            <a
                                href="https://forms.gle/tbjhDPKdMvAuSV1h9"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Complete registration to activate account"
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Complete Registration
                            </a>
                        </div>

                        <div className="rounded bg-blue-50 p-3 border border-blue-100">
                            <div className="flex gap-2">
                                <AlertTriangle className="h-4 w-4 text-blue-600 shrink-0" />
                                <p className="text-xs text-blue-800 leading-relaxed">
                                    Manual approval may take up to 6-8 hours. Please ensure your email matches your registration.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
