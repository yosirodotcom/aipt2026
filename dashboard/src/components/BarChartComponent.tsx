"use client";

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface BarChartProps {
  data: any[];
}

export default function BarChartComponent({ data }: BarChartProps) {
  // Group by year and calculate average total satisfaction
  const yearData: { [key: string]: { year: string, total: number, count: number } } = {};
  
  data.forEach(item => {
    const year = item['Tahun'];
    const satisfaction = Number(item['Kepuasan secara keseluruhan']);
    
    if (year && !isNaN(satisfaction) && satisfaction > 0) {
      if (!yearData[year]) {
        yearData[year] = { year, total: 0, count: 0 };
      }
      yearData[year].total += satisfaction;
      yearData[year].count += 1;
    }
  });

  const chartData = Object.values(yearData).map(yd => ({
    year: yd.year,
    'Rata-rata Kepuasan': Number((yd.total / yd.count).toFixed(2))
  })).sort((a, b) => a.year.localeCompare(b.year));

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorSatisfaction" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="year" 
            tick={{ fill: '#475569' }} 
            axisLine={{ stroke: '#cbd5e1' }} 
          />
          <YAxis 
            domain={[3, 4]} 
            tickCount={6}
            tick={{ fill: '#475569' }} 
            axisLine={{ stroke: '#cbd5e1' }} 
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="Rata-rata Kepuasan" 
            stroke="#1e3a8a" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSatisfaction)" 
            dot={{ r: 6, fill: '#1e3a8a', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 8 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
