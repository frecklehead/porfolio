"use client";

import { motion } from "framer-motion";

const PROJECTS = [
    {
        id: 1,
        title: "Gallery Void",
        year: "2026_01",
        desc: "An immersive virtual art gallery built for independent street artists to showcase their spray-painted murals.",
        tags: ["WebGL", "Three.js", "React"],
        tapeLeft: "20%",
        tapeRotate: "5deg",
        cardRotate: "rotate-0",
        hoverRotate: "-rotate-1",
    },
    {
        id: 2,
        title: "Zine Machine",
        year: "2025_11",
        desc: "A digital tool that lets writers generate printable, beautifully typeset physical zines directly from markdown.",
        tags: ["Next.js", "CSS Grid", "Print Media"],
        tapeLeft: "80%",
        tapeRotate: "-4deg",
        cardRotate: "lg:mt-8 rotate-0",
        hoverRotate: "rotate-1",
    },
    {
        id: 3,
        title: "Midnight API",
        year: "2025_06",
        desc: "A beautifully documented public API providing daily creative prompts. Dark mode by default, elegant typography.",
        tags: ["Node.js", "Express", "Typography"],
        tapeLeft: "50%",
        tapeRotate: "-2deg",
        cardRotate: "rotate-0",
        hoverRotate: "-rotate-1",
    },
];

export default function Projects() {
    return (
        <section className="min-h-screen bg-background py-20 px-6 md:px-16" id="work">
            <div className="max-w-6xl mx-auto w-full">
                <motion.h2
                    className="font-serif text-[clamp(3rem,8vw,6rem)] leading-none mb-16 hover-target"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Selected <br />
                    <span className="block indent-[5vw]">
                        Archive <span className="inline-block w-3 h-3 bg-mint rounded-full ml-2 align-middle" />
                    </span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mt-12">
                    {PROJECTS.map((proj, idx) => (
                        <motion.a
                            key={proj.id}
                            href="#"
                            className={`hover-target relative block p-8 bg-background-off torn-edge group ${proj.cardRotate}`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                        >
                            {/* Tape */}
                            <div
                                className="absolute -top-4 w-24 h-8 bg-white/40 shadow-[0_1px_3px_rgba(0,0,0,0.1)] backdrop-blur-sm z-10"
                                style={{ left: proj.tapeLeft, transform: `translateX(-50%) rotate(${proj.tapeRotate})` }}
                            />

                            {/* Torn Outline */}
                            <div className="torn-outline group-hover:border-mint" />

                            <div className="font-mono text-xs opacity-50 mb-4">{proj.year}</div>
                            <h3 className="font-serif text-4xl mb-4 leading-none">{proj.title}</h3>
                            <p className="font-mono text-sm leading-relaxed mb-8 opacity-80">
                                {proj.desc}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {proj.tags.map((tag, tIdx) => (
                                    <span
                                        key={tag}
                                        className={`bg-mint text-foreground px-2 py-1 text-xs uppercase font-bold transform ${tIdx % 2 === 0 ? '-rotate-2' : 'rotate-1'} transition-transform group-hover:scale-105`}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
