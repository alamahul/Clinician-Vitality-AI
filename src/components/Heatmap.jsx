import React from 'react';
import { clsx } from 'clsx';

const Heatmap = ({ data }) => {
    const getRiskColor = (risk) => {
        switch (risk) {
            case 'Safe': return 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200';
            case 'Moderate': return 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200';
            case 'High': return 'bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-200';
            default: return 'bg-slate-100 text-slate-800 border-slate-200';
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Departmental Burnout Risk</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.map((dept, index) => (
                    <div
                        key={index}
                        className={clsx(
                            "p-4 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between",
                            getRiskColor(dept.riskLevel)
                        )}
                    >
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-lg">{dept.name}</span>
                            <span className="text-xs font-bold px-2 py-1 bg-white/50 rounded-full backdrop-blur-sm">
                                {dept.riskLevel}
                            </span>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm opacity-90">
                                <span>Clinicians</span>
                                <span className="font-medium">{dept.clinicians}</span>
                            </div>
                            <div className="flex justify-between text-sm opacity-90">
                                <span>Vitality Score</span>
                                <span className="font-medium">{dept.score}%</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Safe
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span> Moderate
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span> High Risk
                </div>
            </div>
        </div>
    );
};

export default Heatmap;
