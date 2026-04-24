"use client";

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface LikertFrequencyBarChartProps {
  data: any[];
}

export default function LikertFrequencyBarChart({ data }: LikertFrequencyBarChartProps) {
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
      const counts = { 'Skala 1': 0, 'Skala 2': 0, 'Skala 3': 0, 'Skala 4': 0 };
      data.forEach(d => {
        const val = parseInt(d[attr]);
        if (val >= 1 && val <= 4) {
          counts[`Skala ${val}` as keyof typeof counts]++;
        }
      });

      // Shorten label for Y-axis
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
        ...counts
      };
    });
  }, [data]);

  return (
    <div className="w-full">
      <div className="w-full h-[500px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={120} 
              tick={{ fontSize: 12, fill: '#475569' }}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              labelFormatter={(value, payload) => {
                if (payload && payload.length > 0) return payload[0].payload.fullName;
                return value;
              }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Bar dataKey="Skala 1" stackId="a" fill="#cbd5e1" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Skala 2" stackId="a" fill="#93c5fd" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Skala 3" stackId="a" fill="#2563eb" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Skala 4" stackId="a" fill="#1e3a8a" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-4 text-xs text-slate-400 italic text-center">
        * Grafik batang bertumpuk menunjukkan distribusi jumlah jawaban dari Skala 1 (Kiri) ke Skala 4 (Kanan)
      </p>
    </div>
  );
}
