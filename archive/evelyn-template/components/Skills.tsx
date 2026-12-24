"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const SKILLS = [
    { name: "JavaScript", top: "15%", left: "20%", rotate: "-5deg", type: "serif", size: "text-4xl md:text-5xl" },
    { name: "React.js", top: "25%", left: "65%", rotate: "2deg", type: "mono", size: "text-lg md:text-xl" },
    { name: "CSS Art", top: "45%", left: "25%", rotate: "-2deg", type: "serif", size: "text-5xl md:text-7xl", color: "text-foreground" },
    { name: "GSAP & Motion", top: "60%", left: "65%", rotate: "5deg", type: "mono", size: "text-base md:text-lg" },
    { name: "Three.js", top: "75%", left: "20%", rotate: "-4deg", type: "serif", size: "text-3xl md:text-4xl" },
    { name: "Figma", top: "80%", left: "55%", rotate: "1deg", type: "mono", size: "text-xl" },
    { name: "Concept Design", top: "35%", left: "45%", rotate: "3deg", type: "serif", size: "text-4xl md:text-5xl", color: "text-mint" },
];

export default function Skills() {
    const [lines, setLines] = useState<Array<{ x1: string, y1: string, x2: string, y2: string }>>([]);

    useEffect(() => {
        // Generate organic connecting lines on client side
        if (window.innerWidth < 768) return; // Simple on mobile
        const generatedLines = [];
        for (let i = 0; i < SKILLS.length - 1; i++) {
            generatedLines.push({
                x1: SKILLS[i].left,
                y1: SKILLS[i].top,
                x2: SKILLS[i + 1].left,
                y2: SKILLS[i + 1].top,
            });
        }
        setLines(generatedLines);
    }, []);

    return (
        <section className="min-h-screen bg-background-off py-20 px-6 overflow-hidden relative flex flex-col items-center">
            <div className="w-full max-w-6xl mx-auto flex-grow flex flex-col relative">

                <motion.div
                    className="font-handwriting text-2xl text-foreground text-center mb-12 -rotate-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    tools of the trade
                </motion.div>

                <div className="relative flex-grow min-h-[60vh] w-full">
                    {/* Connecting SVG Lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                        {lines.map((line, idx) => (
                            <line
                                key={idx}
                                x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
                                stroke="currentColor" strokeWidth="1" strokeDasharray="5,5"
                            />
                        ))}
                    </svg>

                    {/* Skill Nodes */}
                    {SKILLS.map((skill, idx) => (
                        <motion.div
                            key={skill.name}
                            className={`absolute whitespace-nowrap hover-target custom-transition hover:z-20
                ${skill.type === "serif" ? "font-serif" : "font-mono uppercase tracking-widest"}
                ${skill.size} 
                ${skill.color || "text-foreground"}
                hover:text-mint hover:font-handwriting hover:scale-110 cursor-none
              `}
                            style={{
                                top: skill.top,
                                left: skill.left,
                                transform: `translate(-50%, -50%) rotate(${skill.rotate})`,
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1, type: "spring" }}
                        >
                            {skill.name}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
