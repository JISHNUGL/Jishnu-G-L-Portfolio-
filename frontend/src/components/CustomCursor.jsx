import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [isHovering, setIsHovering] = useState(false);
    const [cursorType, setCursorType] = useState('default');

    const mouseX = useSpring(0, { damping: 20, stiffness: 300, mass: 0.5 });
    const mouseY = useSpring(0, { damping: 20, stiffness: 300, mass: 0.5 });

    useEffect(() => {
        const moveMouse = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleHoverStart = (e) => {
            const target = e.target;
            const interactive = target.closest('button, a, [data-cursor-hover]');
            if (interactive) {
                setIsHovering(true);
                if (interactive.tagName === 'A' || interactive.closest('a')) {
                    setCursorType('link');
                } else {
                    setCursorType('button');
                }
            }
        };

        const handleHoverEnd = () => {
            setIsHovering(false);
            setCursorType('default');
        };

        window.addEventListener('mousemove', moveMouse);
        window.addEventListener('mouseover', handleHoverStart);
        window.addEventListener('mouseout', handleHoverEnd);

        return () => {
            window.removeEventListener('mousemove', moveMouse);
            window.removeEventListener('mouseover', handleHoverStart);
            window.removeEventListener('mouseout', handleHoverEnd);
        };
    }, [mouseX, mouseY]);

    return (
        <React.Fragment>
            {/* Main Circle Cursor */}
            <motion.div
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gray-900 pointer-events-none z-[9999] hidden md:flex items-center justify-center transition-all duration-300"
                animate={{
                    scale: isHovering ? 2 : 1,
                    backgroundColor: isHovering ? 'rgba(0,0,0,0.02)' : 'rgba(0,0,0,0)',
                    borderColor: isHovering ? 'rgba(239, 68, 68, 0.4)' : 'rgba(0,0,0,0.8)',
                    mixBlendMode: isHovering ? 'difference' : 'normal'
                }}
            />

            {/* Center Dot */}
            <motion.div
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-red-500 rounded-full pointer-events-none z-[9999] hidden md:block"
                animate={{
                    scale: isHovering ? 0 : 1,
                    opacity: isHovering ? 0 : 1
                }}
            />

            {/* Inverted "View" text for images/buttons if needed can be added here */}
        </React.Fragment>
    );
};

export default CustomCursor;
