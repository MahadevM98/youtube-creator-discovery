import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Check, ChevronDown, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Option {
    label: string;
    value: string;
}

interface MultiSelectProps {
    options: Option[];
    value: string[];
    onChange: (value: string[]) => void;
    label: string;
    placeholder?: string;
}

export function MultiSelect({ options, value, onChange, label, placeholder = 'Select...' }: MultiSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);

    const toggleOption = (optionValue: string) => {
        if (value.includes(optionValue)) {
            onChange(value.filter(v => v !== optionValue));
        } else {
            onChange([...value, optionValue]);
        }
    };

    const removeOption = (e: React.MouseEvent, optionValue: string) => {
        e.stopPropagation();
        onChange(value.filter(v => v !== optionValue));
    };

    const displayValue = () => {
        if (value.length === 0) return <span className="text-slate-400">{placeholder}</span>;

        // Show first 2 items + count
        const firstTwo = options.filter(o => value.includes(o.value)).slice(0, 2);
        const remaining = value.length - firstTwo.length;

        return (
            <div className="flex flex-wrap gap-1">
                <AnimatePresence>
                    {firstTwo.map(opt => (
                        <motion.span
                            key={opt.value}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="bg-slate-100 text-slate-700 text-xs px-1.5 py-0.5 rounded-md flex items-center gap-1"
                        >
                            {opt.label}
                            <span role="button" onClick={(e) => removeOption(e, opt.value)} className="hover:text-red-500 cursor-pointer">
                                <X className="h-3 w-3" />
                            </span>
                        </motion.span>
                    ))}
                </AnimatePresence>
                {remaining > 0 && (
                    <motion.span
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="bg-slate-100 text-slate-500 text-xs px-1.5 py-0.5 rounded-md"
                    >
                        +{remaining}
                    </motion.span>
                )}
            </div>
        );
    };

    const filteredOptions = useMemo(() => options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    ), [options, searchTerm]);

    return (
        <div className="relative" ref={containerRef}>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">{label}</label>
            <div
                className="glass-input min-h-[42px] w-full rounded-lg py-1.5 px-3 text-base md:text-sm text-slate-900 shadow-sm cursor-pointer flex items-center justify-between border border-transparent focus-within:ring-1 focus-within:ring-primary focus-within:border-primary/20 bg-white"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex-1 flex flex-wrap gap-1">
                    {displayValue()}
                </div>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                </motion.div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute z-10 mt-1 w-full bg-white rounded-lg shadow-lg border border-slate-100 max-h-60 overflow-hidden py-1 flex flex-col"
                    >
                        {/* Search Input */}
                        <div className="px-2 pb-2 pt-1 border-b border-slate-100">
                            <div className="relative">
                                <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    className="w-full pl-8 pr-3 py-2 text-base md:text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>
                        </div>

                        <div className="overflow-auto flex-1 max-h-48 scrollbar-thin scrollbar-thumb-slate-200">
                            {/* "Any / All" Option - Only show if not filtering or matching */}
                            {searchTerm === '' && (
                                <motion.div
                                    whileHover={{ backgroundColor: '#F8FAFC' }}
                                    className={`px-3 py-2 text-sm cursor-pointer flex items-center justify-between transition-colors ${value.length === 0 ? 'bg-slate-50 text-primary font-medium' : 'text-slate-700'}`}
                                    onClick={() => { onChange([]); setIsOpen(false); }}
                                >
                                    <span>Any / All</span>
                                    {value.length === 0 && <Check className="h-4 w-4" />}
                                </motion.div>
                            )}
                            {searchTerm === '' && <div className="h-px bg-slate-100 my-1" />}

                            {filteredOptions.length === 0 ? (
                                <div className="px-3 py-4 text-center text-xs text-slate-400">
                                    No options found
                                </div>
                            ) : (
                                filteredOptions.map(option => {
                                    const isSelected = value.includes(option.value);
                                    return (
                                        <motion.div
                                            key={option.value}
                                            whileHover={{ backgroundColor: '#F8FAFC' }}
                                            className={`px-3 py-3 md:py-2 text-base md:text-sm cursor-pointer flex items-center justify-between transition-colors ${isSelected ? 'bg-orange-50 text-primary font-medium' : 'text-slate-700'}`}
                                            onClick={() => toggleOption(option.value)}
                                        >
                                            <span>{option.label}</span>
                                            {isSelected && <Check className="h-4 w-4" />}
                                        </motion.div>
                                    );
                                })
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
