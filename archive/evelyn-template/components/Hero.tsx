"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="min-h-screen relative flex flex-col justify-center px-6 md:px-16 overflow-hidden">
            {/* Decorative SVGs */}
            <motion.svg
                className="absolute top-1/4 right-[15%] w-16 md:w-24 text-mint stroke-current fill-none stroke-[1.5]"
                viewBox="0 0 100 100"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
            >
                <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" strokeLinejoin="round" />
            </motion.svg>

            <motion.svg
                className="absolute bottom-[10%] left-[10%] w-24 md:w-32 text-foreground opacity-20 fill-none stroke-[1.5] stroke-current"
                viewBox="0 0 100 200"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
            >
                <path d="M80 10 C30 10, 30 90, 10 100 C30 110, 30 190, 80 190" strokeLinecap="round" />
            </motion.svg>

            <div className="max-w-6xl mx-auto w-full z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20, rotate: -5 }}
                    animate={{ opacity: 1, y: 0, rotate: -5 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-handwriting text-2xl md:text-3xl text-foreground mb-4 inline-block hover-target"
                >
                    hello, i&apos;m
                </motion.div>

                <h1 className="font-serif text-[clamp(4rem,12vw,12rem)] leading-[0.85] tracking-tight hover-target">
                    <motion.span
                        className="block overflow-hidden"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                    >
                        Evelyn
                    </motion.span>
                    <motion.span
                        className="block overflow-hidden md:indent-[10vw]"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                    >
                        Harper <span className="inline-block w-2 md:w-4 h-2 md:h-4 bg-mint rounded-full mb-4 md:mb-8 ml-2" />
                    </motion.span>
                </h1>

                <motion.p
                    className="mt-12 font-mono text-sm md:text-base max-w-lg lowercase relative z-10 hover-target"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    a girl who codes{" "}
                    <span className="relative inline-block ml-1">
                        <span className="relative z-10 font-bold">but also paints</span>
                        <span className="absolute bottom-1 -left-1 w-[105%] h-[30%] bg-mint -z-10 -rotate-2 opacity-60 mix-blend-multiply transition-opacity duration-300 hover:opacity-100" />
                    </span>
                    . crafting digital experiences with an editorial eye and a hacker&apos;s spirit.
                </motion.p>
            </div>

            {/* Code Snippet Decoration */}
            <motion.div
                className="hidden lg:block absolute right-16 bottom-[15%] bg-foreground text-background p-6 text-xs font-mono rounded-sm rotate-3 shadow-[8px_8px_0_#4AE54A] opacity-90 max-w-xs hover-target"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 0.9 }}
                transition={{ type: "spring", stiffness: 100, delay: 1.2 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
            >
                <div><span className="text-mint">const</span> creator <span className="text-mint">=</span> {"{"}</div>
                <div className="pl-4">medium: [<span className="text-mint">&apos;code&apos;</span>, <span className="text-mint">&apos;canvas&apos;</span>],</div>
                <div className="pl-4">style: <span className="text-mint">&apos;editorial_hacker&apos;</span>,</div>
                <div className="pl-4">render: () <span className="text-mint">=&gt;</span> <span className="text-mint">true</span></div>
                <div>{"};"}</div>
                <div className="text-stone-400 mt-2">// compiling aesthetics...</div>
            </motion.div>
        </section>
    );
}
