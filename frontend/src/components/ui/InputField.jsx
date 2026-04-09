import React from 'react';
import { motion } from 'framer-motion';

export const InputField = ({ 
    label, 
    icon: Icon, 
    type = 'text', 
    name, 
    value, 
    onChange, 
    placeholder, 
    required = false,
    className = "",
    actionRight = null
}) => {
    return (
        <motion.div whileTap={{ scale: 0.995 }} className={className}>
            {label && (
                <div className="flex justify-between items-center mb-1.5 ml-1">
                    <label className="block text-sm font-semibold text-slate-700">
                        {label}
                    </label>
                    {actionRight}
                </div>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-600">
                        <Icon className="h-5 w-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                    </div>
                )}
                <input
                    name={name}
                    type={type}
                    required={required}
                    className={`w-full px-4 py-3.5 ${Icon ? 'pl-11' : 'pl-4'} bg-white border border-slate-200 text-slate-900 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium placeholder-slate-400 shadow-sm`}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            </div>
        </motion.div>
    );
};
