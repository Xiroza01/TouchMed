import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Navigation } from 'lucide-react';

const Map = () => {
  const [destination, setDestination] = useState('');

  const departments = [
    { name: 'Cardiology', floor: '3rd Floor, Wing A' },
    { name: 'Radiology (X-Ray/MRI)', floor: 'Basement, Wing B' },
    { name: 'Pharmacy', floor: '1st Floor, Main Lobby' },
    { name: 'Laboratory', floor: '2nd Floor, Wing C' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Hospital Map</h1>
        <p className="text-slate-500 mt-1">Find your way around the campus.</p>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm mb-6 flex items-center gap-3">
        <Search className="w-6 h-6 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search for a department, doctor, or facility..." 
          className="w-full focus:outline-none text-slate-900"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        {/* Mock Interactive Map */}
        <div className="md:col-span-2 bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden relative min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
          
          <div className="text-center">
            <MapPin className="w-16 h-16 text-primary-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">Interactive Floorplan Simulation</p>
            {destination && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 px-6 py-3 bg-primary-600 text-white rounded-full font-medium shadow-lg flex items-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                Navigating to: {destination}
              </motion.div>
            )}
          </div>
        </div>

        {/* Directory */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm h-full overflow-y-auto">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Directory</h3>
          <div className="space-y-4">
            {departments.map((dept, i) => (
              <div 
                key={i} 
                onClick={() => setDestination(dept.name)}
                className="p-4 rounded-2xl hover:bg-primary-50 cursor-pointer border border-transparent hover:border-primary-100 transition-all"
              >
                <h4 className="font-bold text-primary-700">{dept.name}</h4>
                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3" /> {dept.floor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
