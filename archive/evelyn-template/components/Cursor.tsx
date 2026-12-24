"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function Cursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Framer motion spring settings for organic, smooth follow
    const cursorX = useSpring(-100, { stiffness: 500, damping: 28, mass: 0.5 });
    const cursorY = useSpring(-100, { stiffness: 500, damping: 28, mass: 0.5 });

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleHoverStart = () => setIsHovering(true);
        const handleHoverEnd = () => setIsHovering(false);

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("mouseenter", handleMouseEnter);

        const addHoverEvents = () => {
            const interactiveEls = document.querySelectorAll(
                "a, button, input, textarea, .hover-target"
            );
            interactiveEls.forEach((el) => {
                el.addEventListener("mouseenter", handleHoverStart);
                el.addEventListener("mouseleave", handleHoverEnd);
            });
        };

        addHoverEvents();

        // Use MutationObserver to catch elements added dynamically
        const observer = new MutationObserver(addHoverEvents);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseleave", handleMouseLeave);
            document.removeEventListener("mouseenter", handleMouseEnter);
            observer.disconnect();
        };
    }, [cursorX, cursorY, isVisible]);

    if (typeof window !== "undefined" && window.innerWidth <= 768) {
        return null; // hide on mobile natively
    }

    return (
        <motion.div
            className={`custom-cursor ${isHovering ? "active" : ""} ${isVisible ? "opacity-100" : "opacity-0"
                }`}
            style={{
                x: cursorX,
                y: cursorY,
                translateX: "-50%",
                translateY: "-50%",
            }}
        />
    );
}
