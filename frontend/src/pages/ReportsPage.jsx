import React, { useState } from 'react';
import { logisticsService } from '../services/logisticsService';
import { FileBarChart, Download, FileText, Table } from 'lucide-react';

export const ReportsPage = () => {
  const [reportType, setReportType] = useState('Fleet');
  const [fileFormat, setFileFormat] = useState('CSV');
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const response = await logisticsService.exportReport(reportType, fileFormat);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${reportType}_Report.${fileFormat.toLowerCase()}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Export generation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Reports & Operational Export Center</h1>
          <p className="text-xs text-slate-400">Generate and export automated fleet, shipment, fuel, and driver reports in PDF, Excel, and CSV.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <FileBarChart className="h-5 w-5 text-indigo-400" />
            <span>Generate Report File</span>
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1.5">Select Report Category</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:border-indigo-500 font-medium"
              >
                <option value="Fleet">Fleet Vehicle Inventory & Status</option>
                <option value="Shipment">Shipment Orders & Delivery History</option>
                <option value="Fuel">Fuel Refill & Cost Consumption</option>
                <option value="Driver">Driver Ratings & Trip Performance</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1.5">Select File Format</label>
              <div className="grid grid-cols-3 gap-3">
                {['CSV', 'Excel', 'PDF'].map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFileFormat(fmt)}
                    className={`py-3 rounded-xl border text-xs font-bold transition flex items-center justify-center space-x-1.5 ${
                      fileFormat === fmt
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {fmt === 'PDF' && <FileText className="h-4 w-4" />}
                    {fmt === 'Excel' && <Table className="h-4 w-4" />}
                    {fmt === 'CSV' && <Download className="h-4 w-4" />}
                    <span>{fmt}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleDownload}
              disabled={loading}
              className="w-full mt-4 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              <span>{loading ? 'Compiling Report...' : `Export ${reportType} Report (${fileFormat})`}</span>
            </button>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white">Recent Generated Reports</h2>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex justify-between items-center">
              <div>
                <span className="font-bold text-indigo-400">Fleet Inventory Report</span>
                <p className="text-slate-500">Format: CSV • Generated Today</p>
              </div>
              <span className="text-emerald-400 font-semibold">Ready</span>
            </div>
            <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex justify-between items-center">
              <div>
                <span className="font-bold text-indigo-400">Shipment Order Log</span>
                <p className="text-slate-500">Format: PDF Summary • Generated Today</p>
              </div>
              <span className="text-emerald-400 font-semibold">Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
