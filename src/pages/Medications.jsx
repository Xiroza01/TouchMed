import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pill, Info, RefreshCw, CheckCircle2 } from 'lucide-react';

const Medications = () => {
  const [meds, setMeds] = useState([
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', status: 'Active', refills: 2 },
    { id: 2, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily at bedtime', status: 'Active', refills: 0 },
    { id: 3, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily with meals', status: 'Pending Refill', refills: 0 },
  ]);

  const requestRefill = (id) => {
    setMeds(meds.map(med => 
      med.id === id ? { ...med, status: 'Refill Requested', refills: 'Pending' } : med
    ));
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Medications</h1>
        <p className="text-slate-500 mt-1">Manage your active prescriptions and refills.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meds.map((med) => (
          <motion.div 
            key={med.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <Pill className="w-6 h-6 text-emerald-600" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  med.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                  med.status.includes('Requested') ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {med.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{med.name}</h3>
              <p className="text-primary-600 font-medium">{med.dosage}</p>
              
              <div className="mt-4 p-3 bg-slate-50 rounded-xl flex items-start gap-2">
                <Info className="w-4 h-4 text-slate-400 mt-0.5" />
                <p className="text-sm text-slate-600">{med.frequency}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Refills left: <strong className="text-slate-900">{med.refills}</strong>
              </span>
              
              {med.status === 'Active' && med.refills === 0 ? (
                <button 
                  onClick={() => requestRefill(med.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 font-medium rounded-xl hover:bg-primary-100 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" /> Request
                </button>
              ) : med.status.includes('Requested') ? (
                <span className="flex items-center gap-1 text-sm font-medium text-amber-600">
                  <CheckCircle2 className="w-4 h-4" /> Sent to Pharmacy
                </span>
              ) : (
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-400 font-medium rounded-xl cursor-not-allowed">
                  <RefreshCw className="w-4 h-4" /> Request
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Medications;
