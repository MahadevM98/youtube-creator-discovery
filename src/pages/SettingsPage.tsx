import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Key, Save, User, Mail, Shield, Trash2, Eye, EyeOff } from 'lucide-react';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import { validateGoogleApiKey } from '../lib/security';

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
            setProfileMessage({ type: 'success', text: 'Profile updated!' });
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

        if (!validateGoogleApiKey(apiKey)) {
            setKeyMessage({ type: 'error', text: 'Invalid API key format. Must start with AIza and be 39 characters.' });
            setKeyLoading(false);
            return;
        }

        try {
            const { data: existing } = await supabase
                .from('api_keys')
                .select('id')
                .eq('user_id', user?.id)
                .maybeSingle();

            let error;

            if (existing) {
                const { error: updateError } = await supabase
                    .from('api_keys')
                    .update({ key_value: apiKey })
                    .eq('id', existing.id);
                error = updateError;
            } else {
                const { error: insertError } = await supabase
                    .from('api_keys')
                    .insert({
                        user_id: user?.id,
                        key_value: apiKey
                    });
                error = insertError;
            }

            if (error) throw error;
            setKeyMessage({ type: 'success', text: 'API key saved!' });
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
            setKeyMessage({ type: 'success', text: 'API key removed.' });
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
            transition: { staggerChildren: 0.08 }
        }
    };

    const itemVariants = {
        hidden: { y: 15, opacity: 0 },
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
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Settings</h2>
                <p className="text-slate-500 text-sm mt-1">Manage your account and preferences</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main column */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Subscription */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4 flex items-center justify-between">
                            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                                <Shield className="h-4 w-4 text-orange-500" />
                                Subscription
                            </h3>
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${isActive ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                {isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <div className="border-t border-slate-100 px-6 py-5">
                            {!isActive ? (
                                <ActivationPlaceholder />
                            ) : (
                                <div className="text-center py-4">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 mb-3">
                                        <Shield className="h-6 w-6 text-green-600" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-700">Your account is active</p>
                                    <p className="text-xs text-slate-400 mt-1">You have full access to all features</p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Profile */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4">
                            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                                <User className="h-4 w-4 text-slate-400" />
                                Profile
                            </h3>
                        </div>
                        <div className="border-t border-slate-100 px-6 py-5">
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="block text-sm font-medium text-slate-700">Display name</label>
                                        <span className="text-xs text-slate-400">
                                            {fullName.length}/100
                                        </span>
                                    </div>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                        placeholder="Your name"
                                        maxLength={100}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                                    <input
                                        type="email"
                                        value={user?.email}
                                        disabled
                                        className="block w-full rounded-lg border border-slate-200 py-2.5 px-3.5 text-sm text-slate-400 cursor-not-allowed bg-slate-50"
                                    />
                                </div>

                                <AnimatePresence>
                                    {profileMessage.text && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className={`p-3 text-sm rounded-lg ${profileMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}
                                        >
                                            {profileMessage.text}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <button
                                    type="submit"
                                    disabled={updatingProfile}
                                    className="flex items-center gap-2 bg-orange-500 text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50 shadow-sm"
                                >
                                    {updatingProfile ? 'Saving...' : <><Save className="h-4 w-4" /> Save changes</>}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* API Key */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="px-6 py-4">
                            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                                <Key className="h-4 w-4 text-slate-400" />
                                YouTube API key
                            </h3>
                        </div>
                        <div className="border-t border-slate-100 px-6 py-5">
                            <p className="text-sm text-slate-500 mb-5">
                                Get your key from the{' '}
                                <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="text-orange-600 hover:text-orange-700 underline underline-offset-2">
                                    Google Cloud Console
                                </a>.{' '}
                                <Link to="/dashboard/settings/youtube-api-guide" className="text-orange-600 hover:text-orange-700 underline underline-offset-2">
                                    Need help?
                                </Link>
                            </p>

                            <form onSubmit={handleSaveKey} className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="block text-sm font-medium text-slate-700">API key</label>
                                        <span className="text-xs text-slate-400">
                                            {apiKey.length}/64
                                        </span>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type={showApiKey ? 'text' : 'password'}
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            className="block w-full rounded-lg border border-slate-200 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 bg-white transition-colors"
                                            placeholder="AIzaVy..."
                                            maxLength={64}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowApiKey(!showApiKey)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                                            aria-label={showApiKey ? "Hide API Key" : "Show API Key"}
                                        >
                                            {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        type="submit"
                                        disabled={keyLoading}
                                        className="flex items-center gap-2 bg-orange-500 text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50 shadow-sm"
                                    >
                                        {keyLoading ? 'Saving...' : <><Save className="h-4 w-4" /> Save key</>}
                                    </button>

                                    {hasKey && (
                                        <button
                                            type="button"
                                            onClick={handleDeleteKey}
                                            disabled={keyLoading}
                                            className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-2.5 rounded-lg transition-colors disabled:opacity-50"
                                        >
                                            <Trash2 className="h-4 w-4" /> Remove
                                        </button>
                                    )}
                                </div>
                                <AnimatePresence>
                                    {keyMessage.text && (
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className={`text-sm ${keyMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}
                                        >
                                            {keyMessage.text}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </form>
                        </div>
                    </motion.div>

                </div>

                {/* Right column: Help */}
                <motion.div variants={itemVariants}>
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Mail className="h-5 w-5 text-slate-400" />
                            <h3 className="text-sm font-semibold text-slate-900">Questions?</h3>
                        </div>
                        <p className="text-sm text-slate-500 mb-5">
                            We're here to help. Reach out through any of these channels.
                        </p>
                        <div className="space-y-2.5">
                            <a
                                href="https://forms.gle/5ipnsL9hGcDoSdvFA"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 rounded-lg border border-slate-200 hover:border-orange-200 p-3 transition-colors group"
                            >
                                <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-orange-50 transition-colors">
                                    <Mail className="h-4 w-4 text-slate-400 group-hover:text-orange-500 transition-colors" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-700 group-hover:text-orange-600 transition-colors">Submit feedback</p>
                                    <p className="text-xs text-slate-400">Feature requests & bug reports</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Support Request: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0A%0D%0A[Please describe your issue here]`}
                                className="flex items-center gap-3 rounded-lg border border-slate-200 hover:border-orange-200 p-3 transition-colors group"
                            >
                                <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-orange-50 transition-colors">
                                    <Shield className="h-4 w-4 text-slate-400 group-hover:text-orange-500 transition-colors" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-700 group-hover:text-orange-600 transition-colors">Email support</p>
                                    <p className="text-xs text-slate-400">Account help & questions</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Cancel Subscription: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0AI would like to cancel my subscription for Mwebs Influencer Discovery.%0D%0A%0D%0AReason (optional): `}
                                className="flex items-center gap-3 rounded-lg border border-slate-200 hover:border-slate-300 p-3 transition-colors group"
                            >
                                <div className="p-2 bg-slate-50 rounded-lg">
                                    <Shield className="h-4 w-4 text-slate-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">Cancel subscription</p>
                                    <p className="text-xs text-slate-400">End your plan</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
