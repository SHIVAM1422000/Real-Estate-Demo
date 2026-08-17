import React, { useState } from 'react';
import { Download, Upload, RefreshCw, Check, AlertTriangle, Database, Code } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminBackup() {
  const { exportData, importData, resetToDefaults } = useData();

  const [importJsonText, setImportJsonText] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleExport = () => {
    const jsonStr = exportData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `developer_site_export_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setSuccessMsg('Complete website configuration exported to JSON.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleImportText = () => {
    try {
      if (!importJsonText.trim()) return;
      const success = importData(importJsonText);
      if (success) {
        setSuccessMsg('Website state successfully imported and applied!');
        setImportJsonText('');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setErrorMsg('Failed to apply imported configuration.');
        setTimeout(() => setErrorMsg(''), 3000);
      }
    } catch (e) {
      setErrorMsg('Invalid JSON format: ' + e.message);
      setTimeout(() => setErrorMsg(''), 4000);
    }
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result;
        const success = importData(text);
        if (success) {
          setSuccessMsg(`Imported data from ${file.name} successfully!`);
          setTimeout(() => setSuccessMsg(''), 3000);
        } else {
          setErrorMsg('Failed to process JSON file.');
          setTimeout(() => setErrorMsg(''), 3000);
        }
      } catch (err) {
        setErrorMsg('Error reading file: ' + err.message);
        setTimeout(() => setErrorMsg(''), 4000);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Reset all developments, brand settings, and articles back to initial developer defaults? This will erase custom local edits.')) {
      resetToDefaults();
      setSuccessMsg('Reset to pristine master defaults.');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="space-y-10 text-left max-w-4xl">
      
      {/* Top Header */}
      <div className="pb-6 border-b border-white/10">
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
          Multi-Client Portability & Deployment
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
          Client Data Import / Export
        </h1>
        <p className="text-xs text-[#FAF8F5]/60 mt-1 font-light">
          Transfer, backup, and instantly re-skin the entire web application for any real-estate developer client in seconds.
        </p>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2 animate-in fade-in">
          <Check className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center space-x-2 animate-in fade-in">
          <AlertTriangle className="w-4 h-4" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1. Export Card */}
      <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded bg-[#C5A880]/15 flex items-center justify-center text-[#C5A880]">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-[#FAF8F5]">
              1. Export Full Client Snapshot
            </h3>
            <p className="text-xs text-[#FAF8F5]/60 font-light">
              Download complete website data (company profile, all developments, testimonials, journal monographs, and CRM inquiries).
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={handleExport}
            className="px-6 py-3 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download Configuration JSON</span>
          </button>
        </div>
      </div>

      {/* 2. Import Card */}
      <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded bg-blue-500/15 flex items-center justify-center text-blue-400">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-[#FAF8F5]">
              2. Import New Client Dataset
            </h3>
            <p className="text-xs text-[#FAF8F5]/60 font-light">
              Instantly apply a new developer's brand, projects, and contact info via file upload or raw JSON pasting.
            </p>
          </div>
        </div>

        {/* File Upload Button */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
            Upload JSON File
          </label>
          <input
            type="file"
            accept=".json"
            onChange={handleFileImport}
            className="block w-full text-xs text-[#FAF8F5]/60 file:mr-4 file:py-2 file:px-4 file:border file:border-white/10 file:text-xs file:uppercase file:tracking-wider file:font-semibold file:bg-[#1A1A22] file:text-[#FAF8F5] hover:file:bg-[#C5A880] hover:file:text-[#0D0D0F] file:cursor-pointer"
          />
        </div>

        {/* Or Paste Raw JSON */}
        <div className="space-y-2">
          <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 font-medium">
            Or Paste Raw JSON Configuration
          </label>
          <textarea
            rows={5}
            placeholder="Paste exported JSON structure here..."
            value={importJsonText}
            onChange={(e) => setImportJsonText(e.target.value)}
            className="w-full bg-[#1A1A22] border border-white/10 p-3 text-xs font-mono text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
          />
          <button
            onClick={handleImportText}
            disabled={!importJsonText.trim()}
            className="px-6 py-2.5 bg-white/10 hover:bg-[#C5A880] hover:text-[#0D0D0F] disabled:opacity-30 disabled:pointer-events-none transition-colors text-xs font-semibold uppercase tracking-wider"
          >
            Apply Pasted JSON
          </button>
        </div>
      </div>

      {/* 3. Reset Defaults */}
      <div className="bg-[#121217] border border-rose-500/20 p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded bg-rose-500/15 flex items-center justify-center text-rose-400">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-[#FAF8F5]">
              3. Factory Reset Master Architecture
            </h3>
            <p className="text-xs text-[#FAF8F5]/60 font-light">
              Clear all browser modifications and restore original Aurelis signature demo data.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={handleReset}
            className="px-5 py-2.5 border border-rose-500/30 hover:bg-rose-950/40 text-rose-400 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center space-x-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Aurelis Defaults</span>
          </button>
        </div>
      </div>

    </div>
  );
}
