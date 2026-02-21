import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Key, Save, User, Mail, Shield, Trash2, Eye, EyeOff, Copy, Check } from 'lucide-react';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

export default function SettingsPage() {
    const { user, profile } = useAuth();
    const isActive = profile?.is_active;

    const [fullName, setFullName] = useState(profile?.full_name || '');
    const [updatingProfile, setUpdatingProfile] = useState(false);
    const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

    const [apiKey, setApiKey] = useState('');
    const [showApiKey, setShowApiKey] = useState(false);
    const [keyLoading, setKeyLoading] = useState(false);
    const [keyMessage, setKeyMessage] = useState({ type: '', text: '' });
    const [hasKey, setHasKey] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        if (!apiKey) return;
        await navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const fetchApiKey = useCallback(async () => {
        try {
            const { data } = await supabase
                .from('api_keys')
                .select('key_value')
                .eq('user_id', user?.id)
                .single();

            if (data) {
                setApiKey(data.key_value);
                setHasKey(true);
            }
        } catch (error: unknown) {
            console.error('Error fetching API key:', error);
        }
    }, [user?.id]);

    useEffect(() => {
        if (profile) setFullName(profile.full_name || '');
        if (user) fetchApiKey();
    }, [profile, user, fetchApiKey]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setUpdatingProfile(true);
        setProfileMessage({ type: '', text: '' });

        try {
            const { error } = await supabase
                .from('profiles')
                .update({ full_name: fullName })
                .eq('id', user?.id);

            if (error) throw error;
            setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (error: unknown) {
            if (error instanceof Error) {
                setProfileMessage({ type: 'error', text: error.message });
            } else {
                setProfileMessage({ type: 'error', text: 'Failed to update profile' });
            }
        } finally {
            setUpdatingProfile(false);
        }
    };

    const handleSaveKey = async (e: React.FormEvent) => {
        e.preventDefault();
        setKeyLoading(true);
        setKeyMessage({ type: '', text: '' });

        try {
            // Check if key entry exists
            const { data: existing } = await supabase
                .from('api_keys')
                .select('id')
                .eq('user_id', user?.id)
                .maybeSingle();

            let error;

            if (existing) {
                // Update
                const { error: updateError } = await supabase
                    .from('api_keys')
                    .update({ key_value: apiKey })
                    .eq('id', existing.id);
                error = updateError;
            } else {
                // Insert
                const { error: insertError } = await supabase
                    .from('api_keys')
                    .insert({
                        user_id: user?.id,
                        key_value: apiKey
                    });
                error = insertError;
            }

            if (error) throw error;
            setKeyMessage({ type: 'success', text: 'API Key saved successfully!' });
            setHasKey(true);
        } catch (error: unknown) {
            if (error instanceof Error) {
                setKeyMessage({ type: 'error', text: error.message });
            } else {
                setKeyMessage({ type: 'error', text: 'Failed to save API key' });
            }
        } finally {
            setKeyLoading(false);
        }
    };

    const handleDeleteKey = async () => {
        if (!confirm('Are you sure you want to delete your API key?')) return;
        setKeyLoading(true);
        try {
            const { error } = await supabase
                .from('api_keys')
                .update({ key_value: null })
                .eq('user_id', user?.id);

            if (error) throw error;
            setApiKey('');
            setHasKey(false);
            setKeyMessage({ type: 'success', text: 'API Key deleted.' });
        } catch (error: unknown) {
            if (error instanceof Error) {
                setKeyMessage({ type: 'error', text: error.message });
            } else {
                setKeyMessage({ type: 'error', text: 'Failed to delete API key' });
            }
        } finally {
            setKeyLoading(false);
        }
    };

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
            className="space-y-8 pb-10"
        >
            <SEO title="Settings" />
            <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h2>
                <p className="text-slate-500 text-sm">Manage system preferences</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Account Status */}
                    <motion.div variants={itemVariants} className="glass-panel rounded-xl overflow-hidden">
                        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <Shield className="h-4 w-4 text-primary" />
                                Subscription Status
                            </h3>
                            <span className={`inline-flex items-center border px-2.5 py-0.5 text-xs font-bold rounded-lg ${isActive ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                                {isActive ? 'Active' : 'Activation Required'}
                            </span>
                        </div>
                        <div className="p-6">
                            {!isActive ? (
                                <ActivationPlaceholder />
                            ) : (
                                <div className="text-center py-6">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-orange-200 bg-orange-50 mb-4">
                                        <Shield className="h-8 w-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900">Premium Account Active</h3>
                                    <p className="text-slate-500 mt-2 text-sm">Full system access granted</p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Profile Settings */}
                    <motion.div variants={itemVariants} className="glass-panel rounded-xl overflow-hidden">
                        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <User className="h-4 w-4 text-primary" />
                                Profile Information
                            </h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Display Name</label>
                                        <span className="text-xs text-slate-400 font-medium" aria-hidden="true">
                                            {fullName.length}/100
                                        </span>
                                    </div>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-sm"
                                        placeholder="Enter your name"
                                        maxLength={100}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={user?.email}
                                        disabled
                                        className="glass-input block w-full rounded-lg py-2.5 px-4 text-slate-400 cursor-not-allowed opacity-60 text-sm bg-slate-50"
                                    />
                                </div>

                                <div className="pt-2">
                                    <AnimatePresence>
                                        {profileMessage.text && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className={`mb-4 p-3 border text-xs font-bold rounded-lg ${profileMessage.type === 'success' ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'}`}
                                            >
                                                {profileMessage.text}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={updatingProfile}
                                        className="flex items-center justify-center bg-primary text-white border border-transparent rounded-lg px-4 py-2.5 text-sm font-semibold shadow-md hover:bg-primary/90 transition-all disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                    >
                                        {updatingProfile ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                                    </motion.button>
                                </div>
                            </form>
                        </div>
                    </motion.div>

                    {/* API Key Settings */}
                    <motion.div variants={itemVariants} className="glass-panel rounded-xl overflow-hidden">
                        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                <Key className="h-4 w-4 text-primary" />
                                YouTube Data API Key
                            </h3>
                        </div>
                        <div className="p-6">
                            <p className="text-xs text-slate-500 mb-6">
                                Required for search operations. Obtain key from <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="text-primary underline hover:text-orange-700 transition-colors">Google Cloud Console</a>.
                                <br />
                                <Link to="/dashboard/settings/youtube-api-guide" className="text-primary underline hover:text-orange-700 transition-colors font-medium mt-1 inline-block">
                                    Need help? View our step-by-step guide.
                                </Link>
                            </p>

                            <form onSubmit={handleSaveKey} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">API Key</label>
                                    <div className="relative">
                                        <input
                                            type={showApiKey ? 'text' : 'password'}
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            className="glass-input block w-full rounded-lg py-2.5 pl-4 pr-20 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 text-sm"
                                            placeholder="AIzaVy..."
                                            maxLength={64}
                                        />
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                                            {apiKey && (
                                                <button
                                                    type="button"
                                                    onClick={handleCopy}
                                                    className="p-1.5 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 rounded-md transition-colors"
                                                    aria-label={copied ? "Copied" : "Copy API Key"}
                                                >
                                                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => setShowApiKey(!showApiKey)}
                                                className="p-1.5 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 rounded-md transition-colors"
                                                aria-label={showApiKey ? "Hide API Key" : "Show API Key"}
                                            >
                                                {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2 flex items-center gap-3">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={keyLoading}
                                        className="flex items-center justify-center bg-primary text-white border border-transparent rounded-lg px-4 py-2.5 text-sm font-semibold shadow-md hover:bg-primary/90 transition-all disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                    >
                                        {keyLoading ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save API Key</>}
                                    </motion.button>

                                    {hasKey && (
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            type="button"
                                            onClick={handleDeleteKey}
                                            disabled={keyLoading}
                                            className="flex items-center justify-center border border-red-200 bg-red-50 rounded-lg px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition-all disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" /> Delete Key
                                        </motion.button>
                                    )}
                                </div>
                                <AnimatePresence>
                                    {keyMessage.text && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className={`mt-2 text-sm ${keyMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}
                                        >
                                            {keyMessage.text}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </form>
                        </div>
                    </motion.div>

                </div>

                {/* Right Column: Support */}
                <motion.div variants={itemVariants} className="space-y-8">
                    <div className="glass-panel rounded-xl shadow-lg p-6 text-center">
                        <Mail className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold text-slate-900">Need Help?</h3>
                        <p className="mt-2 text-slate-500 text-sm">
                            Support systems online.
                        </p>
                        <div className="space-y-4 mt-6">
                            <p className="text-xs text-slate-500">
                                Select communication channel:
                            </p>

                            <a
                                href="https://forms.gle/5ipnsL9hGcDoSdvFA"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg hover:border-primary/50 p-3 transition-colors text-left group hover:bg-slate-50 shadow-sm"
                            >
                                <div className="p-2 bg-orange-50 border border-orange-100 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Mail className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">Submit Feedback</p>
                                    <p className="text-xs text-slate-500">Request features & report bugs</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Support Request: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0A%0D%0A[Please describe your issue here]`}
                                className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg hover:border-primary/50 p-3 transition-colors text-left group hover:bg-slate-50 shadow-sm"
                            >
                                <div className="p-2 bg-orange-50 border border-orange-100 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">General Support</p>
                                    <p className="text-xs text-slate-500">Account help & inquiries</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Cancel Subscription: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0AI would like to cancel my subscription for Mwebs Influencer Discovery.%0D%0A%0D%0AReason (optional): `}
                                className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg hover:border-primary/50 p-3 transition-colors text-left group hover:bg-slate-50 shadow-sm"
                            >
                                <div className="p-2 bg-orange-50 border border-orange-100 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm group-hover:text-primary transition-colors">Cancel Subscription</p>
                                    <p className="text-xs text-slate-500">Terminate account</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
