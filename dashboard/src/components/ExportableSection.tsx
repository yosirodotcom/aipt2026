"use client";

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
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
      // Temporarily add a class to ensure white background if not set
      const originalBg = sectionRef.current.style.backgroundColor;
      sectionRef.current.style.backgroundColor = '#ffffff';
      
      const canvas = await html2canvas(sectionRef.current, {
        scale: 3, // High resolution (3x)
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      // Restore background
      sectionRef.current.style.backgroundColor = originalBg;
      
      const image = canvas.toDataURL("image/png", 1.0);
      const link = document.createElement('a');
      link.href = image;
      link.download = `${title.toLowerCase().replace(/\s+/g, '_')}_export.png`;
      link.click();
    } catch (err) {
      console.error("Error exporting image", err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:text-blue-600 transition-colors"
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
