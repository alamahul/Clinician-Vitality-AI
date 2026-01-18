import React from 'react';
import { TrendingUp, TrendingDown, Minus, Activity, AlertTriangle, Clock, Users } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const icons = {
    "Total Clinicians Monitored": Users,
    "High-Risk Alerts (Active)": AlertTriangle,
    "Avg. Pajama Time": Clock,
    "System-wide Vitality Score": Activity,
};

const MetricCard = ({ title, value, trend, status, description }) => {
    const Icon = icons[title] || Activity;

    const statusColors = {
        good: "text-emerald-600 bg-emerald-50",
        warning: "text-amber-600 bg-amber-50",
        critical: "text-rose-600 bg-rose-50",
    };

    const trendPositive = trend.startsWith('+');

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex justify-between items-start">
                <div className={twMerge("p-2 rounded-lg", statusColors[status])}>
                    <Icon size={24} />
                </div>
                <div className={clsx("flex items-center text-sm font-medium",
                    status === 'good' ? 'text-emerald-600' :
                        status === 'critical' ? 'text-rose-600' : 'text-amber-600'
                )}>
                    {trend}
                    {trendPositive ? <TrendingUp size={16} className="ml-1" /> : <TrendingDown size={16} className="ml-1" />}
                </div>
            </div>

            <div className="mt-4">
                <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
                <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
                <p className="text-slate-400 text-xs mt-2">{description}</p>
            </div>
        </div>
    );
};

export default MetricCard;
