import React, { useState, useRef, useEffect, useMemo, useId } from 'react';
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
    const [focusedIndex, setFocusedIndex] = useState(0); // For keyboard navigation
    const containerRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const id = useId();
    const labelId = `${id}-label`;
    const listboxId = `${id}-listbox`;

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

    // Reset focused index when search or open state changes
    useEffect(() => {
        // eslint-disable-next-line
        setFocusedIndex(0);
    }, [searchTerm, isOpen]);

    const filteredOptions = useMemo(() => options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    ), [options, searchTerm]);

    const navigatableOptions = useMemo(() => {
        if (searchTerm === '') {
            return [{ label: 'Any / All', value: '__ANY__' }, ...filteredOptions];
        }
        return filteredOptions;
    }, [filteredOptions, searchTerm]);

    const toggleOption = (optionValue: string) => {
        if (value.includes(optionValue)) {
            onChange(value.filter(v => v !== optionValue));
        } else {
            onChange([...value, optionValue]);
        }
    };

    const removeOption = (e: React.MouseEvent | React.KeyboardEvent, optionValue: string) => {
        e.stopPropagation();
        onChange(value.filter(v => v !== optionValue));
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.target !== containerRef.current) return; // Only handle keys on the container itself

        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(!isOpen);
        }
        if (e.key === 'Escape') {
            setIsOpen(false);
            containerRef.current?.focus();
        }
        if (e.key === 'ArrowDown' && !isOpen) {
             e.preventDefault();
             setIsOpen(true);
        }
    };

    const handleSearchKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setIsOpen(false);
            containerRef.current?.focus();
            e.stopPropagation();
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setFocusedIndex(i => Math.min(i + 1, navigatableOptions.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setFocusedIndex(i => Math.max(i - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (navigatableOptions[focusedIndex]) {
                const opt = navigatableOptions[focusedIndex];
                if (opt.value === '__ANY__') {
                     onChange([]);
                     setIsOpen(false);
                     containerRef.current?.focus();
                } else {
                     toggleOption(opt.value);
                }
            }
        }

        // Stop propagation so these keys don't bubble up (e.g. to form submission or container toggles)
        e.stopPropagation();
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
                            <button
                                type="button"
                                onClick={(e) => removeOption(e, opt.value)}
                                className="hover:text-red-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm p-0.5"
                                aria-label={`Remove ${opt.label}`}
                            >
                                <X className="h-3 w-3" />
                            </button>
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

    const focusedOptionId = navigatableOptions[focusedIndex]
        ? `${listboxId}-option-${focusedIndex}`
        : undefined;

    return (
        <div className="relative">
            <label id={labelId} className="block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">{label}</label>
            <div
                ref={containerRef}
                className="glass-input min-h-[42px] w-full rounded-lg py-1.5 px-3 text-base md:text-sm text-slate-900 shadow-sm cursor-pointer flex items-center justify-between border border-transparent focus-within:ring-1 focus-within:ring-primary focus-within:border-primary/20 bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                onClick={() => setIsOpen(!isOpen)}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                role="combobox"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-controls={isOpen ? listboxId : undefined}
                aria-labelledby={labelId}
            >
                <div className="flex-1 flex flex-wrap gap-1">
                    {displayValue()}
                </div>
                <div className="flex items-center gap-1">
                    {value.length > 0 && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onChange([]);
                            }}
                            className="text-slate-400 hover:text-slate-600 p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label="Clear all selections"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id={listboxId}
                        role="listbox"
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
                                    onKeyDown={handleSearchKeyDown}
                                    aria-activedescendant={focusedOptionId}
                                    aria-autocomplete="list"
                                    aria-controls={listboxId}
                                />
                            </div>
                        </div>

                        <div className="overflow-auto flex-1 max-h-48 scrollbar-thin scrollbar-thumb-slate-200">
                            {navigatableOptions.length === 0 ? (
                                <div className="px-3 py-4 text-center text-xs text-slate-400">
                                    No options found
                                </div>
                            ) : (
                                navigatableOptions.map((option, index) => {
                                    const isAny = option.value === '__ANY__';
                                    const isSelected = isAny ? value.length === 0 : value.includes(option.value);
                                    const isFocused = index === focusedIndex;

                                    return (
                                        <React.Fragment key={option.value}>
                                            <motion.div
                                                id={`${listboxId}-option-${index}`}
                                                whileHover={{ backgroundColor: '#F8FAFC' }}
                                                className={`px-3 py-2 text-sm cursor-pointer flex items-center justify-between transition-colors
                                                    ${isSelected ? 'bg-orange-50 text-primary font-medium' : 'text-slate-700'}
                                                    ${isFocused ? 'bg-slate-100 ring-1 ring-inset ring-slate-200' : ''}
                                                `}
                                                onClick={() => {
                                                    if (isAny) {
                                                        onChange([]); setIsOpen(false); containerRef.current?.focus();
                                                    } else {
                                                        toggleOption(option.value); searchInputRef.current?.focus();
                                                    }
                                                }}
                                                role="option"
                                                aria-selected={isSelected}
                                            >
                                                <span>{option.label}</span>
                                                {isSelected && <Check className="h-4 w-4" />}
                                            </motion.div>
                                            {isAny && <div className="h-px bg-slate-100 my-1" />}
                                        </React.Fragment>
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
