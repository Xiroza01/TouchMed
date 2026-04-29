import React, { useState } from 'react';
import { Activity, HeartPulse, Droplet, Wind, FileText, Download, Fingerprint, Loader2, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Vitals = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);

  const [metrics, setMetrics] = useState([
    { title: 'Heart Rate', value: '--', unit: 'bpm', icon: HeartPulse, color: 'text-rose-500', bg: 'bg-rose-50' },
    { title: 'Blood Pressure', value: '--/--', unit: 'mmHg', icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { title: 'Blood Oxygen', value: '--', unit: '%', icon: Wind, color: 'text-sky-500', bg: 'bg-sky-50' },
    { title: 'Blood Glucose', value: '--', unit: 'mg/dL', icon: Droplet, color: 'text-red-500', bg: 'bg-red-50' },
  ]);

  const handleScan = () => {
    setIsScanning(true);
    setHasScanned(false);
    
    // Simulate 3-second hardware sensor read
    setTimeout(() => {
      const hr = Math.floor(Math.random() * (90 - 65 + 1) + 65);
      const sys = Math.floor(Math.random() * (130 - 110 + 1) + 110);
      const dia = Math.floor(Math.random() * (85 - 70 + 1) + 70);
      const o2 = Math.floor(Math.random() * (100 - 95 + 1) + 95);
      const gluc = Math.floor(Math.random() * (105 - 85 + 1) + 85);

      setMetrics([
        { title: 'Heart Rate', value: hr.toString(), unit: 'bpm', icon: HeartPulse, color: 'text-rose-500', bg: 'bg-rose-50' },
        { title: 'Blood Pressure', value: `${sys}/${dia}`, unit: 'mmHg', icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        { title: 'Blood Oxygen', value: o2.toString(), unit: '%', icon: Wind, color: 'text-sky-500', bg: 'bg-sky-50' },
        { title: 'Blood Glucose', value: gluc.toString(), unit: 'mg/dL', icon: Droplet, color: 'text-red-500', bg: 'bg-red-50' },
      ]);
      
      setIsScanning(false);
      setHasScanned(true);
    }, 3000);
  };

  const labs = [
    { name: 'Comprehensive Metabolic Panel', date: 'Oct 24, 2023', status: 'Normal' },
    { name: 'Lipid Panel', date: 'Sep 12, 2023', status: 'Review Needed' },
    { name: 'Complete Blood Count (CBC)', date: 'Aug 05, 2023', status: 'Normal' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Vitals & Labs</h1>
        <p className="text-slate-500 mt-1">Scan your real-time health metrics using the sensor.</p>
      </div>

      {/* Sensor Scan Area */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
        <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: [1, 1.2, 1] }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-primary-100 rounded-full"
              />
            )}
          </AnimatePresence>
          <button 
            onClick={handleScan}
            disabled={isScanning}
            className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl transition-all ${
              isScanning ? 'bg-primary-400' : 'bg-primary-600 hover:bg-primary-700 hover:scale-105 active:scale-95 shadow-primary-500/40'
            }`}
          >
            {isScanning ? <Loader2 className="w-10 h-10 animate-spin" /> : <Fingerprint className="w-10 h-10" />}
          </button>
        </div>
        
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          {isScanning ? "Scanning Vitals..." : hasScanned ? "Vitals Updated Successfully" : "Place finger to scan vitals"}
        </h2>
        <p className="text-slate-500 max-w-md">
          {isScanning 
            ? "Hold your finger steady on the hardware sensor to detect Heart Rate, BP, SpO2, and Glucose levels." 
            : "Using optical sensor array to capture real-time cardiovascular data."}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {metrics.map((metric, i) => (
          <motion.div 
            key={`${metric.title}-${hasScanned}`} // Force re-render animation when scan completes
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className={`w-12 h-12 rounded-2xl ${metric.bg} flex items-center justify-center mb-4`}>
              <metric.icon className={`w-6 h-6 ${metric.color}`} />
            </div>
            <p className="text-slate-500 text-sm font-medium mb-1">{metric.title}</p>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-baseline gap-1">
              {metric.value} <span className="text-sm font-normal text-slate-400">{metric.unit}</span>
            </h3>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Lab Results</h2>
        <div className="space-y-4">
          {labs.map((lab, i) => (
            <div key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{lab.name}</h4>
                  <p className="text-sm text-slate-500">{lab.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  lab.status === 'Normal' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {lab.status}
                </span>
                <button onClick={() => alert(`Downloading ${lab.name} PDF...`)} className="p-2 text-slate-400 hover:text-primary-600 bg-white rounded-xl shadow-sm transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vitals;
