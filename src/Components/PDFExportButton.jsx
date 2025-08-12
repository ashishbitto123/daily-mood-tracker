import React from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const PDFExportButton = ({ data }) => {
  const handleDownload = () => {
    const doc = new jsPDF();
    autoTable(doc, {
      head: [['Date', 'Mood', 'Note']],
      body: data.map(m => [m.date, m.mood, m.note]),
    });
    doc.save('mood-report.pdf');
  };

  return (
    <button onClick={handleDownload} className="px-4 py-2 bg-blue-700 text-white rounded-xl">
      Export PDF
    </button>
  );
};

export default PDFExportButton;
