import React from 'react';

export const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
    const baseStyle = "px-6 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
        primary: "bg-blue-900 text-white hover:bg-blue-800 shadow-lg hover:shadow-xl",
        secondary: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md",
        outline: "border-2 border-blue-900 text-blue-900 hover:bg-blue-50",
        ghost: "text-gray-600 hover:text-blue-900 hover:bg-gray-100"
    };
    return (
        <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
};
