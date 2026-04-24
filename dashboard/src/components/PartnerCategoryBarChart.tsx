"use client";

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

interface PartnerCategoryBarChartProps {
  data: any[];
}

export default function PartnerCategoryBarChart({ data }: PartnerCategoryBarChartProps) {
  const chartData = useMemo(() => {
    const categories: { [key: string]: { total: number, count: number } } = {};

    data.forEach(item => {
      const category = item['Bidang Usaha'] || 'Lainnya';
      const satisfaction = parseFloat(item['Kepuasan secara keseluruhan']);

      if (!isNaN(satisfaction)) {
        if (!categories[category]) {
          categories[category] = { total: 0, count: 0 };
        }
        categories[category].total += satisfaction;
        categories[category].count += 1;
      }
    });

    return Object.keys(categories).map(cat => ({
      category: cat,
      avgSatisfaction: parseFloat((categories[cat].total / categories[cat].count).toFixed(2)),
      count: categories[cat].count,
      displayName: cat.length > 35 ? cat.substring(0, 32) + '...' : cat
    })).sort((a, b) => b.count - a.count).slice(0, 5);
  }, [data]);

  // Skema warna: Gradient dari Dark Blue ke Slate/Grey
  const SHADES = [
    '#1e3a8a', // Blue 900 (Darkest)
    '#2563eb', // Blue 600
    '#60a5fa', // Blue 400
    '#94a3b8', // Slate 400
    '#cbd5e1', // Slate 300 (Lightest/Grey)
  ];

  return (
    <div className="w-full h-[400px]">
      <div className="mb-4 text-sm text-slate-500 font-medium italic">
        * Menampilkan 5 kategori mitra dengan partisipasi responden terbanyak
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{ top: 20, right: 80, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
          <XAxis type="number" domain={[0, 4]} tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
          <YAxis 
            dataKey="displayName" 
            type="category" 
            width={180} 
            tick={{ fontSize: 10, fill: '#475569', fontWeight: 600 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            formatter={(value: any) => [`${value} / 4.00`, 'Rata-rata Kepuasan']}
            labelFormatter={(label, payload) => {
               if (payload && payload.length > 0) return payload[0].payload.category;
               return label;
            }}
          />
          <Bar dataKey="avgSatisfaction" radius={[0, 6, 6, 0]} barSize={35}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={SHADES[index % SHADES.length]} />
            ))}
            <LabelList 
              dataKey="count" 
              position="right" 
              offset={10}
              formatter={(val: any) => `${val} Responden`}
              style={{ fontSize: '11px', fontWeight: 'bold', fill: '#64748b' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
