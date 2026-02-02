import React, { useState, useEffect } from 'react';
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

    useEffect(() => {
        if (profile) setFullName(profile.full_name || '');
        if (user) fetchApiKey();
    }, [profile, user]);

    const fetchApiKey = async () => {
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
        } catch (error) {
            console.error('Error fetching API key:', error);
        }
    };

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
        } catch (error: any) {
            setProfileMessage({ type: 'error', text: error.message });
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
        } catch (error: any) {
            setKeyMessage({ type: 'error', text: error.message });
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
        } catch (error: any) {
            setKeyMessage({ type: 'error', text: error.message });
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
                <h2 className="text-3xl font-bold tracking-tight text-secondary uppercase">Settings</h2>
                <p className="text-muted font-mono text-xs tracking-wider">MANAGE_SYSTEM_PREFERENCES</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Account Status */}
                    <motion.div variants={itemVariants} className="bg-white rounded-none shadow-none border border-border overflow-hidden">
                        <div className="border-b border-border bg-white px-4 py-3 md:px-6 md:py-4 flex items-center justify-between">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2 uppercase tracking-wider">
                                <Shield className="h-4 w-4 text-accent" />
                                Subscription Status
                            </h3>
                            <span className={`inline-flex items-center border border-border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${isActive ? 'bg-accent/10 text-accent border-accent/20' : 'bg-neutral-900 text-neutral-400'}`}>
                                {isActive ? 'Active' : 'Activation Required'}
                            </span>
                        </div>
                        <div className="p-6">
                            {!isActive ? (
                                <ActivationPlaceholder />
                            ) : (
                                <div className="text-center py-6">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-none border border-accent/20 bg-accent/10 mb-4">
                                        <Shield className="h-8 w-8 text-accent" />
                                    </div>
                                    <h3 className="text-lg font-bold text-secondary uppercase tracking-wider">Premium Account Active</h3>
                                    <p className="text-muted mt-2 font-mono text-xs">FULL_SYSTEM_ACCESS_GRANTED</p>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Profile Settings */}
                    <motion.div variants={itemVariants} className="bg-white rounded-none shadow-none border border-border overflow-hidden">
                        <div className="border-b border-border bg-white px-6 py-4">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2 uppercase tracking-wider">
                                <User className="h-4 w-4 text-accent" />
                                Profile Information
                            </h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleUpdateProfile} className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Display Name</label>
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="block w-full bg-white border border-border py-2.5 px-4 text-secondary placeholder-neutral-600 focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm font-mono"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={user?.email}
                                        disabled
                                        className="block w-full bg-white border border-border py-2.5 px-4 text-muted cursor-not-allowed sm:text-sm font-mono"
                                    />
                                </div>

                                <div className="pt-2">
                                    <AnimatePresence>
                                        {profileMessage.text && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className={`mb-4 p-3 border text-xs font-bold uppercase tracking-wider ${profileMessage.type === 'success' ? 'border-green-500/20 bg-green-500/10 text-green-500' : 'border-red-500/20 bg-red-500/10 text-red-500'}`}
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
                                        className="flex items-center justify-center bg-accent border border-accent px-4 py-2.5 text-sm font-bold text-black hover:bg-white hover:text-black transition-all disabled:opacity-50 uppercase tracking-wider"
                                    >
                                        {updatingProfile ? 'Saving...' : <><Save className="mr-2 h-4 w-4" /> Save Changes</>}
                                    </motion.button>
                                </div>
                            </form>
                        </div>
                    </motion.div>

                    {/* API Key Settings */}
                    <motion.div variants={itemVariants} className="bg-white rounded-none shadow-none border border-border overflow-hidden">
                        <div className="border-b border-border bg-white px-6 py-4">
                            <h3 className="text-sm font-bold text-secondary flex items-center gap-2 uppercase tracking-wider">
                                <Key className="h-4 w-4 text-accent" />
                                YouTube Data API Key
                            </h3>
                        </div>
                        <div className="p-6">
                            <p className="text-xs text-muted mb-6 font-mono">
                                REQUIRED_FOR_SEARCH_OPERATIONS. OBTAIN_KEY_FROM <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="text-accent underline hover:text-secondary">GOOGLE_CLOUD_CONSOLE</a>.
                            </p>

                            <form onSubmit={handleSaveKey} className="space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">API Key</label>
                                    <input
                                        type="text"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        className="block w-full bg-white border border-border py-2.5 px-4 text-secondary placeholder-neutral-600 focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm font-mono"
                                        placeholder="AIzaVy..."
                                    />
                                </div>

                                <div className="pt-2 flex items-center gap-3">
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={keyLoading}
                                        className="flex items-center justify-center bg-accent border border-accent px-4 py-2.5 text-sm font-bold text-black hover:bg-white hover:text-black transition-all disabled:opacity-50 uppercase tracking-wider"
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
                                            className="flex items-center justify-center border border-red-500/50 bg-red-500/10 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-500 hover:text-secondary transition-all disabled:opacity-50 uppercase tracking-wider"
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
                    <div className="bg-white border border-border p-6 text-center">
                        <Mail className="h-10 w-10 mx-auto text-accent mb-4" />
                        <h3 className="text-xl font-bold text-secondary uppercase tracking-wider">Need Help?</h3>
                        <p className="mt-2 text-muted text-xs font-mono">
                            SUPPORT_SYSTEMS_ONLINE.
                        </p>
                        <div className="space-y-4 mt-6">
                            <p className="text-xs text-neutral-400 font-mono">
                                SELECT_COMMUNICATION_CHANNEL:
                            </p>

                            <a
                                href="https://forms.gle/5ipnsL9hGcDoSdvFA"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 bg-white border border-border hover:border-accent p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-accent/10 border border-accent/20 group-hover:bg-accent group-hover:text-black transition-colors text-accent">
                                    <Mail className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm uppercase tracking-wider group-hover:text-accent transition-colors">Submit Feedback</p>
                                    <p className="text-[10px] text-muted font-mono">REQUEST_FEATURES // REPORT_BUGS</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Support Request: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0A%0D%0A[Please describe your issue here]`}
                                className="flex items-center gap-3 bg-white border border-border hover:border-accent p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-accent/10 border border-accent/20 group-hover:bg-accent group-hover:text-black transition-colors text-accent">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm uppercase tracking-wider group-hover:text-accent transition-colors">General Support</p>
                                    <p className="text-[10px] text-muted font-mono">ACCOUNT_HELP // INQUIRIES</p>
                                </div>
                            </a>

                            <a
                                href={`mailto:support@mwebs.io?subject=Cancel Subscription: ${user?.email}&body=Name: ${fullName}%0D%0AEmail: ${user?.email}%0D%0AI would like to cancel my subscription for Mwebs Influencer Discovery.%0D%0A%0D%0AReason (optional): `}
                                className="flex items-center gap-3 bg-white border border-border hover:border-accent p-3 transition-colors text-left group"
                            >
                                <div className="p-2 bg-accent/10 border border-accent/20 group-hover:bg-accent group-hover:text-black transition-colors text-accent">
                                    <Shield className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary text-sm uppercase tracking-wider group-hover:text-accent transition-colors">Cancel Subscription</p>
                                    <p className="text-[10px] text-muted font-mono">TERMINATE_ACCOUNT</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
