"use client";

import { useEffect } from "react";

export default function LiveBackground() {
    useEffect(() => {
        const root = document.documentElement;
        let movementTimeout: NodeJS.Timeout;

        const handleMouseMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;

            // Update position
            root.style.setProperty('--mouse-x', `${x}px`);
            root.style.setProperty('--mouse-y', `${y}px`);

            // Grow effect: scale up when moving
            root.style.setProperty('--bg-scale', '1.1');

            // Debounce the "Shrink" effect
            clearTimeout(movementTimeout);
            movementTimeout = setTimeout(() => {
                root.style.setProperty('--bg-scale', '1');
            }, 200);
        };

        document.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            clearTimeout(movementTimeout);
        };
    }, []);

    return <div className="live-background"></div>;
}
