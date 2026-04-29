import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, Clock, MapPin, User, Plus, X, Stethoscope, Hospital, ActivitySquare } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Sarah Jenkins', dept: 'Cardiology', hospital: 'Central City Hospital', date: 'Today', time: '2:30 PM', type: 'Video AI', status: 'Upcoming' },
  ]);
  const [isBooking, setIsBooking] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [newAppt, setNewAppt] = useState({ doctor: '', dept: '', hospital: '', date: '', time: '', type: 'Video AI' });
  const navigate = useNavigate();

  // AI Logic to determine department and hospital based on symptoms
  useEffect(() => {
    if (!symptoms) {
      setNewAppt(prev => ({ ...prev, doctor: '', dept: '', hospital: '' }));
      return;
    }

    const lowerSymptoms = symptoms.toLowerCase();
    let suggestedDept = 'General Practice';
    let suggestedDoctor = 'Dr. AI Assistant (General)';
    let suggestedHospital = 'City Health Clinic (1.2 mi away)';

    if (lowerSymptoms.includes('heart') || lowerSymptoms.includes('chest') || lowerSymptoms.includes('pressure')) {
      suggestedDept = 'Cardiology';
      suggestedDoctor = 'Dr. AI CardioBot';
      suggestedHospital = 'Metro General Hospital (3.4 mi away)';
    } else if (lowerSymptoms.includes('skin') || lowerSymptoms.includes('rash') || lowerSymptoms.includes('itch')) {
      suggestedDept = 'Dermatology';
      suggestedDoctor = 'Dr. AI DermaBot';
      suggestedHospital = 'Westside Skin Center (0.8 mi away)';
    } else if (lowerSymptoms.includes('bone') || lowerSymptoms.includes('joint') || lowerSymptoms.includes('pain')) {
      suggestedDept = 'Orthopedics';
      suggestedDoctor = 'Dr. AI OrthoBot';
      suggestedHospital = 'Valley Orthopedic Institute (5.1 mi away)';
    }

    setNewAppt(prev => ({ ...prev, dept: suggestedDept, doctor: suggestedDoctor, hospital: suggestedHospital }));
  }, [symptoms]);

  const handleBook = (e) => {
    e.preventDefault();
    if (!newAppt.doctor || !newAppt.date || !newAppt.time) return;
    
    setAppointments([
      ...appointments,
      {
        id: Date.now(),
        doctor: newAppt.doctor,
        dept: newAppt.dept,
        hospital: newAppt.hospital,
        date: newAppt.date,
        time: newAppt.time,
        type: newAppt.type,
        status: 'Upcoming'
      }
    ]);
    setIsBooking(false);
    setSymptoms('');
    setNewAppt({ doctor: '', dept: '', hospital: '', date: '', time: '', type: 'Video AI' });
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Appointments</h1>
          <p className="text-slate-500 mt-1">Book AI consultations or in-person visits.</p>
        </div>
        <button 
          onClick={() => setIsBooking(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl font-medium shadow-sm hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" /> Book AI Consult
        </button>
      </div>

      <div className="space-y-4">
        {appointments.map((appt) => (
          <motion.div 
            key={appt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          >
            <div className="flex gap-4 items-center">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center shrink-0">
                {appt.type.includes('Video') ? <Stethoscope className="w-7 h-7 text-primary-600" /> : <User className="w-7 h-7 text-primary-600" />}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{appt.doctor}</h3>
                <p className="text-sm text-primary-600 font-medium">{appt.dept}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4" /> {appt.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {appt.time}</span>
                  <span className="flex items-center gap-1 text-slate-700 font-medium"><MapPin className="w-4 h-4 text-slate-400" /> {appt.hospital} ({appt.type})</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
              <button className="flex-1 md:flex-none px-4 py-2 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors">Reschedule</button>
              <button 
                onClick={() => appt.type.includes('Video') ? navigate('/telemedicine') : navigate('/map')}
                className={`flex-1 md:flex-none px-4 py-2 text-white font-medium rounded-xl transition-colors ${appt.type.includes('Video') ? 'bg-primary-600 hover:bg-primary-700' : 'bg-slate-900 hover:bg-slate-800'}`}
              >
                {appt.type.includes('Video') ? 'Join AI Call' : 'Get Directions'}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-xl rounded-3xl p-6 md:p-8 shadow-2xl relative my-8"
            >
              <button onClick={() => setIsBooking(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Smart Appointment</h2>
              <p className="text-slate-500 mb-6">Describe your problem, and AI will route you.</p>
              
              <form onSubmit={handleBook} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Describe Symptoms / Problem</label>
                  <textarea 
                    rows={3}
                    required
                    value={symptoms}
                    onChange={e => setSymptoms(e.target.value)}
                    placeholder="e.g. I have a sharp pain in my chest..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                  />
                </div>

                <AnimatePresence>
                  {symptoms.length > 3 && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-primary-50 rounded-2xl p-4 border border-primary-100 space-y-3"
                    >
                      <div className="flex items-center gap-2 text-primary-700 font-semibold mb-2">
                        <ActivitySquare className="w-5 h-5" /> AI Analysis Complete
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <Stethoscope className="w-5 h-5 text-primary-500 mt-0.5" />
                        <div>
                          <p className="text-xs text-primary-600/80 font-medium uppercase tracking-wider">Suggested Specialist</p>
                          <p className="font-medium text-slate-900">{newAppt.doctor} <span className="text-slate-500 font-normal">({newAppt.dept})</span></p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Hospital className="w-5 h-5 text-primary-500 mt-0.5" />
                        <div>
                          <p className="text-xs text-primary-600/80 font-medium uppercase tracking-wider">Recommended Nearby Hospital</p>
                          <p className="font-medium text-slate-900">{newAppt.hospital}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                    <input 
                      required type="date" 
                      value={newAppt.date}
                      onChange={e => setNewAppt({...newAppt, date: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none bg-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                    <input 
                      required type="time" 
                      value={newAppt.time}
                      onChange={e => setNewAppt({...newAppt, time: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none bg-white" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Consultation Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer p-3 border border-slate-200 rounded-xl flex-1 hover:bg-slate-50 transition-colors">
                      <input type="radio" checked={newAppt.type === 'Video AI'} onChange={() => setNewAppt({...newAppt, type: 'Video AI'})} className="accent-primary-600 w-4 h-4" /> 
                      <span className="font-medium text-slate-700">Video AI</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-3 border border-slate-200 rounded-xl flex-1 hover:bg-slate-50 transition-colors">
                      <input type="radio" checked={newAppt.type === 'In-Person'} onChange={() => setNewAppt({...newAppt, type: 'In-Person'})} className="accent-primary-600 w-4 h-4" /> 
                      <span className="font-medium text-slate-700">In-Person</span>
                    </label>
                  </div>
                </div>

                <button type="submit" disabled={!symptoms} className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium mt-4 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                  Confirm Smart Booking
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Appointments;
