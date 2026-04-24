"use client";

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, LabelList } from 'recharts';

interface DivergingLikertChartProps {
  data: any[];
}

export default function DivergingLikertChart({ data }: DivergingLikertChartProps) {
  const attributes = [
    "Kesesuaian program dengan kebutuhan mitra",
    "Kejelasan ruang lingkup kerja sama",
    "Profesionalisme tim pelaksana",
    "Ketepatan waktu pelaksanaan",
    "Kemudahan berkomunikasi",
    "Respons terhadap permasalahan",
    "Manfaat program bagi institusi mitra",
    "Dampak terhadap peningkatan kapasitas SDM",
    "Komitmen keberlanjutan kerja sama",
    "Kepuasan secara keseluruhan"
  ];

  const chartData = useMemo(() => {
    return attributes.map(attr => {
      const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
      let totalValid = 0;

      data.forEach(d => {
        const val = parseInt(d[attr]);
        if (val >= 1 && val <= 4) {
          counts[val as keyof typeof counts]++;
          totalValid++;
        }
      });

      // Calculate percentages for diverging effect
      // 1 & 2 are negative (left), 3 & 4 are positive (right)
      const p1 = totalValid ? -(counts[1] / totalValid * 100) : 0;
      const p2 = totalValid ? -(counts[2] / totalValid * 100) : 0;
      const p3 = totalValid ? (counts[3] / totalValid * 100) : 0;
      const p4 = totalValid ? (counts[4] / totalValid * 100) : 0;

      // Shorten label
      let shortLabel = attr;
      if (attr.includes("Kesesuaian")) shortLabel = "Kesesuaian";
      else if (attr.includes("ruang lingkup")) shortLabel = "Ruang Lingkup";
      else if (attr.includes("Profesionalisme")) shortLabel = "Profesionalisme";
      else if (attr.includes("Ketepatan waktu")) shortLabel = "Ketepatan Waktu";
      else if (attr.includes("berkomunikasi")) shortLabel = "Komunikasi";
      else if (attr.includes("Respons")) shortLabel = "Responsivitas";
      else if (attr.includes("Manfaat")) shortLabel = "Manfaat";
      else if (attr.includes("kapasitas SDM")) shortLabel = "Kapasitas SDM";
      else if (attr.includes("Komitmen")) shortLabel = "Keberlanjutan";
      else if (attr.includes("Kepuasan")) shortLabel = "Kepuasan Total";

      return {
        name: shortLabel,
        fullName: attr,
        skala1: Number(p1.toFixed(1)),
        skala2: Number(p2.toFixed(1)),
        skala3: Number(p3.toFixed(1)),
        skala4: Number(p4.toFixed(1)),
        // Values for labels (absolute)
        v1: counts[1] > 0 ? `${Math.abs(p1).toFixed(0)}%` : '',
        v2: counts[2] > 0 ? `${Math.abs(p2).toFixed(0)}%` : '',
        v3: counts[3] > 0 ? `${Math.abs(p3).toFixed(0)}%` : '',
        v4: counts[4] > 0 ? `${Math.abs(p4).toFixed(0)}%` : '',
      };
    }).sort((a, b) => (a.skala3 + a.skala4) - (b.skala3 + b.skala4)); // Sort by most positive
  }, [data]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg border border-slate-200 rounded-lg text-xs">
          <p className="font-bold mb-2 text-slate-800">{payload[0].payload.fullName}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1e3a8a]" />
              <span>Sangat Puas: {payload[0].payload.skala4}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#3b82f6]" />
              <span>Puas: {payload[0].payload.skala3}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#94a3b8]" />
              <span>Tidak Puas: {Math.abs(payload[0].payload.skala2)}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
              <span>Sangat Tidak Puas: {Math.abs(payload[0].payload.skala1)}%</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[600px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={chartData}
          stackOffset="sign"
          margin={{ top: 20, right: 30, left: 40, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
          <XAxis type="number" domain={[-100, 100]} hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={120} 
            tick={{ fontSize: 11, fill: '#475569', fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
          <Legend verticalAlign="top" align="center" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
          
          <ReferenceLine x={0} stroke="#000" strokeWidth={2} />

          {/* Negative Bars (Left) - Shades of Slate/Grey */}
          <Bar dataKey="skala1" name="Sangat Tidak Puas" stackId="stack" fill="#cbd5e1">
             <LabelList dataKey="v1" position="inside" fill="#475569" fontSize={10} fontWeight="bold" />
          </Bar>
          <Bar dataKey="skala2" name="Tidak Puas" stackId="stack" fill="#94a3b8">
             <LabelList dataKey="v2" position="inside" fill="#fff" fontSize={10} fontWeight="bold" />
          </Bar>

          {/* Positive Bars (Right) - Shades of Blue */}
          <Bar dataKey="skala3" name="Puas" stackId="stack" fill="#3b82f6">
             <LabelList dataKey="v3" position="inside" fill="#fff" fontSize={10} fontWeight="bold" />
          </Bar>
          <Bar dataKey="skala4" name="Sangat Puas" stackId="stack" fill="#1e3a8a">
             <LabelList dataKey="v4" position="inside" fill="#fff" fontSize={10} fontWeight="bold" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2 px-24">
        <span>← KURANG PUAS</span>
        <span>SANGAT PUAS →</span>
      </div>
    </div>
  );
}
