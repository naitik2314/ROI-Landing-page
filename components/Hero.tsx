"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import MapBackground from "./MapBackground";
import CompanySearch from "./CompanySearch";
import FactChip from "./FactChip";
import factsData from "../content/facts.json";

function AnimatedCounter({ end, duration = 1.2 }: { end: number; duration?: number }) {
    const spring = useSpring(0, { duration: duration * 1000, bounce: 0 });
    const display = useTransform(spring, (current) =>
        `$${current.toFixed(1)}T`
    );

    useEffect(() => {
        spring.set(end);
    }, [spring, end]);

    return <motion.span className="tabular-nums">{display}</motion.span>;
}

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 md:px-0">
            <MapBackground />

            {/* Main Content Overlay */}
            <div className="relative z-30 w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-8 md:gap-10">

                {/* Headline Group */}
                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-tight">
                            US healthcare costs <br className="hidden md:block" />
                            <span className="text-gradient">
                                <AnimatedCounter end={1.4} />
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-lg md:text-xl text-offwhite/60 font-light max-w-2xl mx-auto"
                    >
                        Discover how much your organization is contributing to this number—and how to reduce it.
                    </motion.p>
                </div>

                {/* Facts Row */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                    {factsData.slice(0, 3).map((fact, i) => (
                        <FactChip key={fact.id} label={fact.text} delay={0.6 + (i * 0.1)} />
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="w-full mt-4"
                >
                    <div className="mb-3 text-sm font-medium text-offwhite/50 tracking-wider uppercase">
                        Calculate for your company
                    </div>
                    <CompanySearch />
                </motion.div>

            </div>
        </section>
    );
}
