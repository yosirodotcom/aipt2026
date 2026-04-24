"use client";

import React, { useState, useMemo } from 'react';
import { Users, Star, Building2, TrendingUp, Calendar } from 'lucide-react';
import surveyData from '../../public/data/survey_data.json';
import RadarChartComponent from '../components/RadarChartComponent';
import BarChartComponent from '../components/BarChartComponent';
import LikertFrequencyTable from '../components/LikertFrequencyTable';
import LikertFrequencyBarChart from '../components/LikertFrequencyBarChart';
import DivergingLikertChart from '../components/DivergingLikertChart';
import PartnerCategoryBarChart from '../components/PartnerCategoryBarChart';
import DataTable from '../components/DataTable';
import ExportableSection from '../components/ExportableSection';

export default function Home() {
  const [selectedYear, setSelectedYear] = useState<string>('Semua');
  const rawData = surveyData as any[];

  const years = useMemo(() => {
    const uniqueYears = Array.from(new Set(rawData.map(d => d.Tahun))).filter(Boolean);
    return ['Semua', ...uniqueYears.sort()];
  }, [rawData]);

  const filteredData = useMemo(() => {
    if (selectedYear === 'Semua') return rawData;
    return rawData.filter(d => d.Tahun === selectedYear);
  }, [rawData, selectedYear]);

  // Calculate summary statistics based on filtered data
  const totalRespondents = filteredData.length;
  
  const validSatisfactionData = filteredData.filter(d => d['Kepuasan secara keseluruhan'] !== undefined && d['Kepuasan secara keseluruhan'] !== "");
  const sumSatisfaction = validSatisfactionData.reduce((acc, curr) => acc + Number(curr['Kepuasan secara keseluruhan']), 0);
  const averageSatisfaction = validSatisfactionData.length > 0 ? (sumSatisfaction / validSatisfactionData.length).toFixed(2) : '0.00';
  
  const uniquePartners = new Set(filteredData.map(d => d['Nama Instansi'])).size;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Kepuasan Mitra</h1>
            <p className="text-slate-500 mt-1">Analisis hasil kuesioner kerjasama tahun 2024 - 2026</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 w-full sm:w-auto">
              <Calendar size={18} className="text-blue-900" />
              <label className="text-sm font-semibold text-slate-700 whitespace-nowrap">Filter Tahun:</label>
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer text-blue-900"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="bg-[#1e3a8a] text-white px-4 py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-blue-900 transition-all">
              {totalRespondents} Responden {selectedYear !== 'Semua' ? `Tahun ${selectedYear}` : 'Total'}
            </div>
          </div>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 text-blue-900 rounded-full flex items-center justify-center shrink-0">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Responden</p>
              <p className="text-2xl font-bold text-slate-900">{totalRespondents}</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 text-blue-900 rounded-full flex items-center justify-center shrink-0">
              <Star size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Rata-rata Kepuasan</p>
              <div className="flex items-baseline gap-1">
                <p className="text-2xl font-bold text-slate-900">{averageSatisfaction}</p>
                <p className="text-sm text-slate-500">/ 4.0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 text-blue-900 rounded-full flex items-center justify-center shrink-0">
              <Building2 size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Mitra Unik</p>
              <p className="text-2xl font-bold text-slate-900">{uniquePartners}</p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ExportableSection id="radar-chart" title={`Analisis Ketimpangan Indikator (${selectedYear})`}>
            <RadarChartComponent data={filteredData} />
          </ExportableSection>
          
          <ExportableSection id="bar-chart" title="Tren Rata-rata Kepuasan Per Tahun">
            <BarChartComponent data={filteredData} />
          </ExportableSection>
        </div>

        <ExportableSection id="diverging-chart" title={`Diverging Analysis: Sentimen Kepuasan (${selectedYear})`}>
          <DivergingLikertChart data={filteredData} />
        </ExportableSection>

        <ExportableSection id="category-chart" title={`Rata-rata Kepuasan Berdasarkan Kategori Mitra (${selectedYear})`}>
          <PartnerCategoryBarChart data={filteredData} />
        </ExportableSection>

        {/* Frequency Table */}
        <ExportableSection id="frequency-table" title={`Distribusi Frekuensi Jawaban (${selectedYear})`}>
          <LikertFrequencyTable data={filteredData} />
        </ExportableSection>

        <ExportableSection id="frequency-bar-chart" title={`Visualisasi Distribusi Frekuensi (${selectedYear})`}>
          <LikertFrequencyBarChart data={filteredData} />
        </ExportableSection>

        {/* Data Table */}
        <ExportableSection id="data-table" title="Data Respons Kuesioner & Saran Mitra">
          <DataTable data={filteredData} />
        </ExportableSection>
      </div>
    </div>
  );
}
