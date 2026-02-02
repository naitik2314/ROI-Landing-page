"use client";

import { motion } from "framer-motion";
import usa from "@svg-maps/usa";

export default function MapBackground() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-ink">
            {/* Map Container */}
            <motion.div
                className="absolute inset-0 z-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <div className="w-full h-full flex items-center justify-center">
                    <svg
                        viewBox={usa.viewBox}
                        preserveAspectRatio="xMidYMid meet"
                        className="w-[90%] h-[90%] text-white/10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {usa.locations.map((loc: { id: string, name: string, path: string }) => (
                            <path
                                key={loc.id}
                                d={loc.path}
                                fill="#374151"
                                fillOpacity="0.3"
                                stroke="white"
                                strokeOpacity="0.15" // Subtle state borders
                                strokeWidth="1.5"
                                vectorEffect="non-scaling-stroke"
                                aria-label={loc.name}
                            />
                        ))}
                    </svg>
                </div>
            </motion.div>

            {/* Subtle Vignette to keep focus center */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0B0F1A_100%)] z-20 pointer-events-none" />
        </div>
    );
}
