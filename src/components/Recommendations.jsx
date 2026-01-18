import React from 'react';
import { AlertCircle, Zap, Info } from 'lucide-react';
import { clsx } from 'clsx';

const Recommendations = ({ items }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <AlertCircle size={20} className="text-rose-600" />;
            case 'proactive': return <Zap size={20} className="text-amber-600" />;
            default: return <Info size={20} className="text-indigo-600" />;
        }
    };

    const getBgColor = (type) => {
        switch (type) {
            case 'critical': return 'border-l-4 border-l-rose-500 bg-rose-50';
            case 'proactive': return 'border-l-4 border-l-amber-500 bg-amber-50';
            default: return 'border-l-4 border-l-indigo-500 bg-indigo-50';
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-800">AI Recommendations</h2>
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full">
                    {items.length} New
                </span>
            </div>

            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={clsx(
                            "p-4 rounded-r-lg shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 cursor-pointer",
                            getBgColor(item.type)
                        )}
                    >
                        <div className="flex gap-3">
                            <div className="mt-1 flex-shrink-0">
                                {getIcon(item.type)}
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                                    {item.message}
                                </p>
                                <div className="mt-2 text-xs text-slate-400 font-medium">
                                    {item.timestamp}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-2.5 px-4 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                Generate Full Report
            </button>
        </div>
    );
};

export default Recommendations;
