import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const FluidBackground = () => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-white">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-red-500/5 blur-[120px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -100, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-500/5 blur-[100px]"
            />
        </div>
    );
};

export default FluidBackground;
