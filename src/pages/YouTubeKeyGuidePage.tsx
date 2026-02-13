import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Plus, Key, Shield, ExternalLink, PlaySquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function YouTubeKeyGuidePage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 pb-10 max-w-4xl mx-auto"
        >
            <SEO title="YouTube API Key Guide" />

            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4">
                <Link to="/dashboard/settings" className="inline-flex items-center text-sm text-slate-500 hover:text-primary transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Settings
                </Link>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">Get Your YouTube Data API Key</h2>
                    <p className="text-slate-500 mt-2">Follow these steps to generate a free API key for searching YouTube creators.</p>
                </div>
            </motion.div>

            {/* Steps Container */}
            <div className="grid gap-6">

                {/* Step 1 */}
                <motion.div variants={itemVariants} className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                        <Globe className="w-5 h-5" />
                    </div>
                    <div className="space-y-3 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">1. Go to Google Cloud Console</h3>
                        <p className="text-slate-600 text-sm">
                            Navigate to the Google Cloud Console. You may need to sign in with your Google account.
                        </p>
                        <a
                            href="https://console.cloud.google.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                        >
                            Open Console <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </motion.div>

                {/* Step 2 */}
                <motion.div variants={itemVariants} className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                        <Plus className="w-5 h-5" />
                    </div>
                    <div className="space-y-3 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">2. Create a Project</h3>
                        <p className="text-slate-600 text-sm">
                            Click on the project selector dropdown in the top navigation bar. Click <strong>"New Project"</strong>, give it a name (e.g., "YouTube Creator Search"), and click <strong>"Create"</strong>.
                        </p>
                    </div>
                </motion.div>

                {/* Step 3 */}
                <motion.div variants={itemVariants} className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
                        <PlaySquare className="w-5 h-5" />
                    </div>
                    <div className="space-y-3 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">3. Enable YouTube Data API v3</h3>
                        <p className="text-slate-600 text-sm">
                            In the left sidebar, go to <strong>"APIs & Services"</strong> &gt; <strong>"Library"</strong>.
                            Search for <strong>"YouTube Data API v3"</strong>. Select it and click the blue <strong>"Enable"</strong> button.
                        </p>
                    </div>
                </motion.div>

                {/* Step 4 */}
                <motion.div variants={itemVariants} className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                        <Key className="w-5 h-5" />
                    </div>
                    <div className="space-y-3 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">4. Create Credentials</h3>
                        <p className="text-slate-600 text-sm">
                            Go to <strong>"APIs & Services"</strong> &gt; <strong>"Credentials"</strong>.
                            Click <strong>"Create Credentials"</strong> at the top and select <strong>"API Key"</strong>.
                        </p>
                    </div>
                </motion.div>

                {/* Step 5 */}
                <motion.div variants={itemVariants} className="glass-panel p-6 rounded-xl flex gap-4 border-l-4 border-l-primary">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-primary">
                        <Shield className="w-5 h-5" />
                    </div>
                    <div className="space-y-3 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">5. Copy & Save Your Key</h3>
                        <p className="text-slate-600 text-sm">
                            Copy the generated API key (starts with <code>AIza...</code>).
                            Come back to this app's Settings page and paste it into the <strong>"YouTube Data API Key"</strong> field.
                        </p>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs text-slate-500 mt-2">
                            <strong>Note:</strong> We recommend restricting your key. In Google Cloud Console, click "Edit API key", under "API restrictions" select "Restrict key", and check "YouTube Data API v3". This prevents unauthorized usage.
                        </div>
                    </div>
                </motion.div>

            </div>

            <motion.div variants={itemVariants} className="flex justify-center pt-6">
                <Link
                    to="/dashboard/settings"
                    className="inline-flex items-center justify-center bg-primary text-white border border-transparent rounded-lg px-6 py-3 text-sm font-semibold shadow-md hover:bg-primary/90 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                    I have my key, take me to Settings
                </Link>
            </motion.div>
        </motion.div>
    );
}
