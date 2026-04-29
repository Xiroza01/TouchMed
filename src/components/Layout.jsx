import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Pill, Activity, MapPin, Ambulance, AlertTriangle, X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Medications', path: '/medications', icon: Pill },
    { name: 'Vitals', path: '/vitals', icon: Activity },
    { name: 'Map', path: '/map', icon: MapPin },
  ];

  const [isSosActive, setIsSosActive] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);

  useEffect(() => {
    let timer;
    if (isSosActive && sosCountdown > 0) {
      timer = setTimeout(() => setSosCountdown(sosCountdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [isSosActive, sosCountdown]);

  const triggerSos = () => {
    setIsSosActive(true);
    setSosCountdown(5);
  };

  const cancelSos = () => {
    setIsSosActive(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('touchmed_authenticated');
    localStorage.removeItem('touchmed_current_user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 relative">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            TouchMed
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 font-medium'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 space-y-2">
          <button 
            onClick={triggerSos}
            className="flex items-center justify-center gap-2 w-full py-3 bg-red-500 text-white rounded-xl font-medium shadow-md shadow-red-500/20 hover:bg-red-600 transition-colors"
          >
            <Ambulance className="w-5 h-5" />
            SOS
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 text-slate-600 rounded-xl font-medium hover:bg-slate-200 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        {navItems.slice(0, 4).map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 p-2 rounded-lg ${
                isActive ? 'text-primary-600' : 'text-slate-400'
              }`
            }
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{item.name}</span>
          </NavLink>
        ))}
        <button 
          onClick={triggerSos}
          className="flex flex-col items-center gap-1 p-2 rounded-lg text-red-500"
        >
          <Ambulance className="w-6 h-6" />
          <span className="text-[10px] font-medium">SOS</span>
        </button>
      </nav>

      {/* Global SOS Modal */}
      <AnimatePresence>
        {isSosActive && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-red-600 text-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl relative overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none opacity-20">
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-64 h-64 bg-white rounded-full blur-3xl"></motion.div>
              </div>

              <div className="relative z-10">
                <AlertTriangle className="w-20 h-20 mx-auto mb-6 text-white" />
                <h2 className="text-3xl font-bold mb-2">EMERGENCY SOS</h2>
                
                {sosCountdown > 0 ? (
                  <>
                    <p className="text-red-100 mb-6 text-lg">Dispatching ambulance to your exact location in...</p>
                    <div className="text-7xl font-bold mb-8">{sosCountdown}</div>
                    <button 
                      onClick={cancelSos}
                      className="w-full py-4 bg-white text-red-600 rounded-xl font-bold text-lg hover:bg-red-50 transition-colors"
                    >
                      CANCEL SOS
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-red-100 mb-6 text-lg">Ambulance dispatched. ETA: 4 Minutes.</p>
                    <div className="w-full h-32 bg-black/20 rounded-xl mb-8 flex items-center justify-center">
                      <Ambulance className="w-12 h-12 text-white animate-pulse" />
                    </div>
                    <button 
                      onClick={cancelSos}
                      className="w-full py-4 bg-white/20 text-white rounded-xl font-bold text-lg hover:bg-white/30 transition-colors"
                    >
                      Close Overlay
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
