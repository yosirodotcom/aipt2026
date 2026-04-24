"use client";

import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface RadarChartProps {
  data: any[];
}

export default function RadarChartComponent({ data }: RadarChartProps) {
  // Define Likert attributes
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

  // Calculate averages
  const averages = attributes.map(attr => {
    const validData = data.filter(d => d[attr] !== undefined && d[attr] !== "");
    const sum = validData.reduce((acc, curr) => acc + Number(curr[attr]), 0);
    const avg = validData.length > 0 ? (sum / validData.length).toFixed(2) : 0;
    
    // Shorten labels for the chart
    let shortLabel = attr;
    if (attr.includes("Kesesuaian")) shortLabel = "Kesesuaian Program";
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
      subject: shortLabel,
      fullLabel: attr,
      A: Number(avg),
      fullMark: 4,
    };
  });

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={averages}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 4]} tick={{ fill: '#94a3b8' }} />
          <Radar name="Rata-rata Skor" dataKey="A" stroke="#1e3a8a" fill="#1e3a8a" fillOpacity={0.6} />
          <Tooltip 
            formatter={(value: any) => [`${value} / 4.00`, 'Rata-rata']}
            labelFormatter={(label, payload) => {
              if (payload && payload.length > 0) {
                return payload[0].payload.fullLabel;
              }
              return label;
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
