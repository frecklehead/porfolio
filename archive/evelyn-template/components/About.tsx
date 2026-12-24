"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="min-h-screen bg-background-off flex items-center py-20 px-6 md:px-16 overflow-hidden">
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">

                {/* Text Content */}
                <div className="order-2 md:order-1">
                    <motion.div
                        className="font-handwriting text-2xl text-foreground mb-6 -rotate-3 inline-block hover-target"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        my story &rarr;
                    </motion.div>

                    <motion.div
                        className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-relaxed space-y-6 hover-target"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <p>
                            I believe code is just another{" "}
                            <span className="relative inline-block font-bold">
                                medium for art
                                <span className="absolute bottom-1 -left-1 w-[105%] h-[30%] bg-mint -z-10 -rotate-2 opacity-60 mix-blend-multiply transition-opacity duration-300 hover:opacity-100" />
                            </span>
                            . My work lives in the intersection of strict logic and organic creativity.
                        </p>
                        <p>
                            When I&apos;m not writing functions, I&apos;m sketching out urban landscapes or experimenting with typography in my physical zines.
                        </p>
                    </motion.div>

                    <motion.div
                        className="mt-12 font-mono text-sm uppercase tracking-wider opacity-70 hover-target"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <p className="mb-2">&gt; Based in New York</p>
                        <p>&gt; 5 years making things on the internet</p>
                    </motion.div>
                </div>

                {/* Polaroid Graphic */}
                <motion.div
                    className="order-1 md:order-2 relative w-full max-w-[400px] mx-auto hover-target"
                    initial={{ opacity: 0, rotate: -10, y: 50 }}
                    whileInView={{ opacity: 1, rotate: 3, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring" }}
                    whileHover={{ rotate: 0, scale: 1.02 }}
                >
                    {/* Tape */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-3 w-24 h-8 bg-white/40 shadow-sm backdrop-blur-sm z-20" />

                    {/* Small Flower Doodle SVG */}
                    <svg className="absolute -top-6 -left-8 w-12 text-mint stroke-current fill-none stroke-[2] -rotate-12 z-20" viewBox="0 0 100 100">
                        <path d="M50 50 C50 20 20 20 50 50 C80 20 50 20 50 50 C80 80 50 80 50 50 C20 80 50 80 50 50" strokeLinejoin="round" />
                        <circle cx="50" cy="50" r="5" className="fill-background-off stroke-none" />
                    </svg>

                    {/* Polaroid Body */}
                    <div className="bg-background p-4 pb-16 shadow-[0_10px_40px_rgba(26,58,26,0.08)]">
                        <div className="bg-[#EBEBEB] aspect-[4/5] flex items-center justify-center font-handwriting text-foreground/50 text-2xl">
                            [ image goes here ]
                        </div>
                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-handwriting text-2xl text-foreground whitespace-nowrap">
                            me, probably coding.
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
