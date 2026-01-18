import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';

const AnalyticsChart = ({ data }) => {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full">
            <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-800">Predictive Analytics</h2>
                <p className="text-sm text-slate-500">Correlation: Pajama Time vs. Burnout Probability (30 Days)</p>
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis
                            dataKey="day"
                            stroke="#64748B"
                            tick={{ fontSize: 12 }}
                            tickLine={false}
                            axisLine={{ stroke: '#E2E8F0' }}
                        />
                        <YAxis
                            yAxisId="left"
                            stroke="#64748B"
                            tick={{ fontSize: 12 }}
                            tickLine={false}
                            axisLine={{ stroke: '#E2E8F0' }}
                            label={{ value: 'Pajama Time (min)', angle: -90, position: 'insideLeft', style: { fill: '#64748B', fontSize: 10 } }}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            stroke="#F43F5E"
                            tick={{ fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            label={{ value: 'Burnout Prob (%)', angle: 90, position: 'insideRight', style: { fill: '#F43F5E', fontSize: 10 } }}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="pajamaTime"
                            stroke="#4F46E5"
                            strokeWidth={3}
                            dot={{ fill: '#4F46E5', r: 4 }}
                            activeDot={{ r: 6 }}
                            name="Pajama Time"
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="burnoutProb"
                            stroke="#F43F5E"
                            strokeWidth={3}
                            dot={{ fill: '#F43F5E', r: 4 }}
                            strokeDasharray="5 5"
                            name="Burnout Prob"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AnalyticsChart;
