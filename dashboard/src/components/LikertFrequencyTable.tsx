"use client";

import React, { useMemo } from 'react';

interface LikertFrequencyTableProps {
  data: any[];
}

export default function LikertFrequencyTable({ data }: LikertFrequencyTableProps) {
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

  const frequencyData = useMemo(() => {
    return attributes.map(attr => {
      const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
      data.forEach(d => {
        const val = parseInt(d[attr]);
        if (val >= 1 && val <= 4) {
          counts[val as keyof typeof counts]++;
        }
      });
      
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      
      return {
        attribute: attr,
        counts,
        total
      };
    });
  }, [data]);

  return (
    <div className="w-full">
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Indikator Kepuasan</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 bg-slate-200 uppercase">Skala 1</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-white bg-blue-300 uppercase">Skala 2</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-white bg-blue-600 uppercase">Skala 3</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-white bg-blue-900 uppercase">Skala 4</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase bg-slate-100">Total</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {frequencyData.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm text-slate-700 font-medium">
                  {row.attribute}
                </td>
                <td className="px-4 py-4 text-center text-sm font-bold text-slate-500 bg-slate-50">
                  {row.counts[1]}
                </td>
                <td className="px-4 py-4 text-center text-sm font-bold text-blue-400 bg-blue-50/30">
                  {row.counts[2]}
                </td>
                <td className="px-4 py-4 text-center text-sm font-bold text-blue-700 bg-blue-50/50">
                  {row.counts[3]}
                </td>
                <td className="px-4 py-4 text-center text-sm font-bold text-blue-900 bg-blue-100/50">
                  {row.counts[4]}
                </td>
                <td className="px-4 py-4 text-center text-sm font-bold text-slate-600 bg-slate-50">
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-400 italic">
        * Keterangan: 1 (Sangat Tidak Puas), 2 (Tidak Puas), 3 (Puas), 4 (Sangat Puas)
      </p>
    </div>
  );
}
