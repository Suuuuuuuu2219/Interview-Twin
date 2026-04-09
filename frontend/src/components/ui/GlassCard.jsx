import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', delay = 0, hover = true, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
            className={`glass rounded-2xl p-6 transition-all duration-300 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};
