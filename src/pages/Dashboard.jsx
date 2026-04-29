import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Activity, 
  Stethoscope, 
  FileText, 
  Video, 
  ChevronRight,
  Bell,
  MapPin,
  LogOut
} from 'lucide-react';

const Dashboard = () => {
  const [userName, setUserName] = useState('Patient');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('touchmed_authenticated');
    localStorage.removeItem('touchmed_current_user');
    navigate('/login');
  };

  useEffect(() => {
    const storedName = localStorage.getItem('touchmed_current_user');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Good Morning, {userName}</h1>
          <p className="text-slate-500 mt-1">Here is your health overview for today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
            <Bell className="w-6 h-6 text-slate-600" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button 
            onClick={handleLogout}
            className="md:hidden p-3 bg-white text-slate-600 rounded-full shadow-sm hover:shadow-md transition-shadow"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Vitals & Wearables Banner */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-6 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-primary-100 font-medium mb-1">Heart Rate</p>
              <h2 className="text-4xl font-bold flex items-baseline gap-2">
                72 <span className="text-lg font-normal text-primary-200">bpm</span>
              </h2>
            </div>
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
              <HeartPulse className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="mt-6">
            <div className="h-16 flex items-end gap-1">
              {[40, 55, 45, 70, 65, 80, 72, 75, 68, 72].map((val, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-1 bg-white/30 rounded-t-sm"
                ></motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 font-medium mb-1">Next Appointment</p>
              <h3 className="text-xl font-bold text-slate-900">Dr. Sarah Jenkins</h3>
              <p className="text-sm text-primary-600 font-medium mt-1">Cardiologist</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-6 bg-slate-50 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-slate-900">Today, 2:30 PM</p>
              <p className="text-xs text-slate-500">Video Consultation</p>
            </div>
            <button 
              onClick={() => navigate('/telemedicine')}
              className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
            >
              Join Call
            </button>
          </div>
        </motion.div>
      </section>

      {/* Quick Access */}
      <section>
        <h3 className="text-xl font-bold text-slate-900 mb-4">Quick Access</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Telemedicine', icon: Video, color: 'bg-blue-100 text-blue-600', path: '/telemedicine' },
            { name: 'Prescriptions', icon: FileText, color: 'bg-emerald-100 text-emerald-600', path: '/medications' },
            { name: 'Lab Results', icon: Activity, color: 'bg-purple-100 text-purple-600', path: '/vitals' },
            { name: 'Hospital Map', icon: MapPin, color: 'bg-orange-100 text-orange-600', path: '/map' },
          ].map((action, i) => (
            <motion.button
              key={action.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(action.path)}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-3 group"
            >
              <div className={`p-4 rounded-2xl ${action.color} group-hover:scale-110 transition-transform`}>
                <action.icon className="w-6 h-6" />
              </div>
              <span className="font-medium text-slate-700 text-sm">{action.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Recent Records */}
      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-900">Recent Records</h3>
          <button className="text-primary-600 text-sm font-medium flex items-center hover:text-primary-700">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { title: 'Complete Blood Count', date: 'Oct 24, 2023', status: 'Available' },
            { title: 'Chest X-Ray', date: 'Oct 15, 2023', status: 'Available' },
            { title: 'Prescription Refill', date: 'Oct 10, 2023', status: 'Processed' },
          ].map((record, i) => (
            <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer border border-transparent hover:border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{record.title}</h4>
                  <p className="text-sm text-slate-500">{record.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-medium rounded-full">
                  {record.status}
                </span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
