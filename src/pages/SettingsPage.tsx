import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Key, Save, User, Mail, Shield, Trash2 } from 'lucide-react';
import ActivationPlaceholder from '../components/ActivationPlaceholder';
import { motion, AnimatePresence } from 'framer-motion';

export default function SettingsPage() {
    const { user, profile } = useAuth();
    const isActive = profile?.is_active;

    const [fullName, setFullName] = useState(profile?.full_name || '');
    const [updatingProfile, setUpdatingProfile] = useState(false);
    const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

    const [apiKey, setApiKey] = useState('');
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
            <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold tracking-tight text-secondary">Settings</h2>
                <p className="text-muted text-sm">Manage system preferences</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Account Status */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="border-b border-gray-100 bg-white px-4 py-3 md:px-6 md:py-4 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2">
                                <Shield className="h-4 w-4 text-primary" />
                                Subscription Status
                            </h3>
                            <span className={`inline-flex items-center border px-2.5 py-0.5 text-xs font-bold rounded-lg ${isActive ? 'bg-primary/10 text-primary border-primary/20' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                                {isActive ? 'Active' : 'Activation Required'}
                            </span>
                        </div>
                        <div className="p-6">
                            {!isActive ? (
                                <ActivationPlaceholder />
                            ) : (
                                <div className="text-center py-6">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 mb-4">
                                        <Shield className="h-8 w-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-bold text-secondary">Premium Account Active</h3>
                                    <p className="text-muted mt-2 text-sm">Full system access granted</p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Profile Settings */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="border-b border-gray-100 bg-white px-6 py-4">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2">
                                <User className="h-4 w-4 text-primary" />
                                Profile Information
                            </h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Display Name</label>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-secondary placeholder-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={user?.email}
                                        disabled
                                        className="block w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 px-4 text-muted cursor-not-allowed sm:text-sm"
                                    />
                                </div>

                                <div className="pt-2">
                                    <AnimatePresence>
                                        {profileMessage.text && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className={`mb-4 p-3 border text-xs font-bold rounded-lg ${profileMessage.type === 'success' ? 'border-green-500/20 bg-green-500/10 text-green-600' : 'border-red-500/20 bg-red-500/10 text-red-600'}`}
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
                                        className="flex items-center justify-center bg-primary text-white border border-transparent rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-primary/90 transition-all disabled:opacity-50"
                                    >
                                        {updatingProfile ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                                    </motion.button>
                                </div>
                            </form>
                        </div>
                    </motion.div>

                    {/* API Key Settings */}
                    <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="border-b border-gray-100 bg-white px-6 py-4">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2">
                                <Key className="h-4 w-4 text-primary" />
                                YouTube Data API Key
                            </h3>
                        </div>
                        <div className="p-6">
                            <p className="text-xs text-muted mb-6">
                                Required for search operations. Obtain key from <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="text-primary underline hover:text-secondary">Google Cloud Console</a>.
                            </p>

                            <form onSubmit={handleSaveKey} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">API Key</label>
                                    <input
                                        type="text"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        className="block w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-secondary placeholder-neutral-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
                                        placeholder="AIzaVy..."
                                    />
                                </div>

                                <div className="pt-2 flex items-center gap-3">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={keyLoading}
                                        className="flex items-center justify-center bg-primary text-white border border-transparent rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-primary/90 transition-all disabled:opacity-50"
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
                                            className="flex items-center justify-center border border-red-200 bg-red-50 rounded-lg px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition-all disabled:opacity-50"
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
                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 text-center">
                        <Mail className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold text-secondary">Need Help?</h3>
                        <p className="mt-2 text-muted text-sm">
                            Support systems online.
                        </p>
                        <div className="space-y-4 mt-6">
                            <p className="text-xs text-gray-400">
                                Select communication channel:
                            </p>

                            <a
                                href="https://forms.gle/5ipnsL9hGcDoSdvFA"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg hover:border-primary p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-primary/10 border border-primary/20 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Mail className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm group-hover:text-primary transition-colors">Submit Feedback</p>
                                    <p className="text-xs text-muted">Request features & report bugs</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Support Request: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0A%0D%0A[Please describe your issue here]`}
                                className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg hover:border-primary p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-primary/10 border border-primary/20 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm group-hover:text-primary transition-colors">General Support</p>
                                    <p className="text-xs text-muted">Account help & inquiries</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Cancel Subscription: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0AI would like to cancel my subscription for Mwebs Influencer Discovery.%0D%0A%0D%0AReason (optional): `}
                                className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg hover:border-primary p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-primary/10 border border-primary/20 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm group-hover:text-primary transition-colors">Cancel Subscription</p>
                                    <p className="text-xs text-muted">Terminate account</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
