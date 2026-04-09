import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedButton = ({ 
    children, 
    onClick, 
    variant = 'primary', 
    className = '', 
    type = 'button',
    disabled = false,
    fullWidth = false,
    ...props 
}) => {
    const baseStyles = "px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2";
    
    const variants = {
        primary: "bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/30",
        secondary: "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200",
        danger: "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30",
        ghost: "hover:bg-slate-100 text-slate-600"
    };

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            onClick={onClick}
            type={type}
            disabled={disabled}
            {...props}
        >
            {children}
        </motion.button>
    );
};
