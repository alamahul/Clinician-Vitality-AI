import React from 'react';
import { METRICS, DEPARTMENT_DATA, CHART_DATA, RECOMMENDATIONS } from '../data/mockData';
import MetricCard from './MetricCard';
import Heatmap from './Heatmap';
import AnalyticsChart from './AnalyticsChart';
import Recommendations from './Recommendations';
import { Activity } from 'lucide-react';

const DashboardLayout = () => {
    return (
        <div className="min-h-screen bg-slate-50 p-6 sm:p-8 lg:p-12 font-sans">
            <header className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
                            <Activity className="text-white" size={24} />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                            Clinician Vitality AI
                        </h1>
                    </div>
                    <p className="text-slate-500 font-medium ml-1">
                        Real-time Burnout Prediction & Monitoring System
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-slate-800">Harvard HSIL Hackathon 2026</p>
                        <p className="text-xs text-slate-500">Last updated: Just now</p>
                    </div>
                    <img
                        src="https://ui-avatars.com/api/?name=Admin+User&background=4F46E5&color=fff"
                        alt="Profile"
                        className="w-10 h-10 rounded-full border-2 border-white shadow-md"
                    />
                </div>
            </header>

            {/* Executive Overview - Metrics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {METRICS.map((metric, idx) => (
                    <MetricCard key={idx} {...metric} />
                ))}
            </section>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - 2/3 width */}
                <div className="lg:col-span-2 space-y-8">
                    <Heatmap data={DEPARTMENT_DATA} />
                    <AnalyticsChart data={CHART_DATA} />
                </div>

                {/* Right Column - 1/3 width */}
                <div className="lg:col-span-1">
                    <Recommendations items={RECOMMENDATIONS} />
                </div>

            </div>
        </div>
    );
};

export default DashboardLayout;
