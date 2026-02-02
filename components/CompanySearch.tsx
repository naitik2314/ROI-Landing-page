"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { companies } from "@/lib/companies";
import clsx from "clsx";

export default function CompanySearch() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredCompanies = companies.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
    );

    const handleSearch = (slug?: string) => {
        // Navigate to ROI page with query
        const target = slug || query; // fallback to query if not a known slug
        if (!target) return;
        console.log(`Navigating to /roi?company=${encodeURIComponent(target)}`);
        router.push(`/roi?company=${encodeURIComponent(target)}`);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((prev) =>
                prev < filteredCompanies.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (selectedIndex >= 0 && filteredCompanies[selectedIndex]) {
                handleSearch(filteredCompanies[selectedIndex].slug);
            } else {
                handleSearch();
            }
        } else if (e.key === "Escape") {
            setIsOpen(false);
        }
    };

    return (
        <div className="relative w-full max-w-md mx-auto">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-white/40 group-focus-within:text-accent-start transition-colors">
                    <Search size={20} />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    className="w-full pl-12 pr-32 py-4 text-lg glass-input rounded-xl text-white placeholder-white/30 outline-none"
                    placeholder="Type your company..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                        setSelectedIndex(-1);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                    onKeyDown={onKeyDown}
                />
                <div className="absolute inset-y-0 right-2 flex items-center">
                    <button
                        onClick={() => handleSearch()}
                        className="flex items-center gap-2 bg-gradient-to-r from-accent-start to-accent-end text-ink font-semibold px-4 py-2 rounded-lg hover:brightness-110 transition-all font-sans"
                    >
                        Calculate
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && query.length > 0 && filteredCompanies.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl overflow-hidden z-50 p-2"
                    >
                        <ul>
                            {filteredCompanies.map((company, index) => (
                                <li
                                    key={company.slug}
                                    onMouseEnter={() => setSelectedIndex(index)}
                                    onClick={() => handleSearch(company.slug)}
                                    className={clsx(
                                        "px-4 py-3 rounded-lg cursor-pointer flex items-center justify-between transition-colors",
                                        index === selectedIndex ? "bg-white/10" : "hover:bg-white/5"
                                    )}
                                >
                                    <span className="text-white/90">{company.name}</span>
                                    {index === selectedIndex && (
                                        <ArrowRight size={16} className="text-accent-start opacity-70" />
                                    )}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
