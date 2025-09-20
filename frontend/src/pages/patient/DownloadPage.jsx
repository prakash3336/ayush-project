import React from 'react';

export default function DownloadPage() {
  const handleDownload = (format) => {
    fetch(`/api/v1/patient/download?format=${format}`)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `medical_records.${format}`;
        a.click();
      });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Download My Records</h1>
      <div className="flex gap-4">
        <button
          onClick={() => handleDownload('pdf')}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Download PDF
        </button>
        <button
          onClick={() => handleDownload('json')}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          Download JSON
        </button>
      </div>
    </div>
  );
}
