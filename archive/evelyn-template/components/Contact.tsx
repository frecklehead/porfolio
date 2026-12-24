"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section className="min-h-[80vh] bg-background flex flex-col justify-center items-center text-center px-6 relative border-none" id="contact">
            <div className="max-w-4xl mx-auto w-full z-10">
                <motion.div
                    className="font-handwriting text-2xl text-foreground mb-6 -rotate-2 inline-block hover-target"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    let&apos;s create together
                </motion.div>

                <motion.h2
                    className="font-serif text-[clamp(3rem,8vw,8rem)] leading-none mb-12 hover-target"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    Say Hello.
                </motion.h2>

                <motion.a
                    href="mailto:hello@evelynharper.com"
                    className="font-serif italic text-[clamp(1.5rem,3vw,2.5rem)] text-foreground relative inline-block group hover-target"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    hello@evelynharper.com
                    <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-mint origin-right scale-x-0 transition-transform duration-400 group-hover:scale-x-100 group-hover:origin-left" />
                </motion.a>

                <motion.div
                    className="mt-24 flex justify-center gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    {[
                        { name: "Github", url: "#" },
                        { name: "Instagram", url: "#" },
                        { name: "Website", url: "#" }
                    ].map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            className="font-handwriting text-2xl text-foreground flex items-center gap-2 hover:text-mint transition-all duration-300 hover:-translate-y-1 hover:rotate-3 hover-target"
                        >
                            {link.name}
                        </a>
                    ))}
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 font-mono text-xs opacity-50 text-center w-full"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
            >
                Handcrafted with code & coffee. &copy; {new Date().getFullYear()} Evelyn Harper.
            </motion.div>
        </section>
    );
}
