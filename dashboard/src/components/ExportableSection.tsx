"use client";

import React, { useRef } from 'react';
import { Download } from 'lucide-react';

interface ExportableSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function ExportableSection({ id, title, children }: ExportableSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!sectionRef.current) return;
    
    try {
      // Import html-to-image secara dinamis
      const { toPng } = await import('html-to-image');
      
      // Menunggu sebentar untuk memastikan Recharts sudah render sempurna
      await new Promise(resolve => setTimeout(resolve, 100));

      const dataUrl = await toPng(sectionRef.current, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        pixelRatio: 2, // Resolusi tinggi (Retina style)
        style: {
          borderRadius: '0px',
        },
        // Filter untuk memastikan tidak ada elemen yang mengganggu
        filter: (node) => {
          const exclusionClasses = ['export-ignore'];
          return !exclusionClasses.some(cls => (node as HTMLElement).classList?.contains(cls));
        }
      });
      
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${title.toLowerCase().replace(/\s+/g, '_')}_export.png`;
      link.click();
    } catch (err) {
      console.error("Error exporting image:", err);
      alert("Gagal mengunduh gambar. Pastikan semua chart sudah muncul sepenuhnya di layar.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:text-blue-900 transition-colors"
          title="Download as High-Res Image"
        >
          <Download size={16} />
          <span>Export Image</span>
        </button>
      </div>
      <div ref={sectionRef} className="p-6 bg-white">
        {children}
      </div>
    </div>
  );
}
