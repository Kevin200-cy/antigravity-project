import React from 'react';

export const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{title}</h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mb-4 rounded-full"></div>
        {subtitle && <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
);
