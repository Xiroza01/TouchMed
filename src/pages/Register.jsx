import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, ScanFace, User, ArrowRight, Loader2 } from 'lucide-react';
import { bufferToBase64URLString } from '../utils/webauthn';

const Register = () => {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const navigate = useNavigate();

  const [isScanning, setIsScanning] = useState(false);

  const handleNext = () => setStep(step + 1);

  const handleRegisterBiometric = async () => {
    try {
      if (!window.PublicKeyCredential) {
        alert("WebAuthn is not supported in this browser.");
        return;
      }
      setIsScanning(true);

      const challenge = window.crypto.getRandomValues(new Uint8Array(32));
      const userId = window.crypto.getRandomValues(new Uint8Array(16));

      const publicKeyCredentialCreationOptions = {
        challenge: challenge,
        rp: { name: "TouchMed Hospital System" },
        user: {
          id: userId,
          name: `patient_${Date.now()}@touchmed.local`,
          displayName: fullName || "Patient",
        },
        pubKeyCredParams: [
          { alg: -7, type: "public-key" },
          { alg: -257, type: "public-key" }
        ],
        authenticatorSelection: {
          userVerification: "required",
        },
        timeout: 60000,
        attestation: "none",
      };

      const credential = await navigator.credentials.create({
        publicKey: publicKeyCredentialCreationOptions,
      });

      const credentialId = bufferToBase64URLString(credential.rawId);
      
      const existingUsers = JSON.parse(localStorage.getItem('touchmed_users') || '[]');
      existingUsers.push({
        name: fullName || "Patient",
        credentialId: credentialId
      });
      localStorage.setItem('touchmed_users', JSON.stringify(existingUsers));
      
      setIsScanning(false);
      navigate('/login');
    } catch (error) {
      setIsScanning(false);
      console.error("Biometric registration failed:", error);
      alert("Failed to register biometric: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl p-8 border border-slate-100 relative overflow-hidden">
        
        {/* Progress bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
          <motion.div 
            className="h-full bg-primary-600"
            initial={{ width: '33%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Personal Details</h2>
                <p className="text-slate-500 text-sm">Enter your basic info to get started.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Health ID (Optional)</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="XXX-XXX-XXXX" />
                </div>
              </div>

              <button onClick={handleNext} className="w-full py-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors flex justify-center items-center gap-2 mt-8">
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 text-center"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Face Recognition</h2>
                <p className="text-slate-500 text-sm">Position your face within the frame.</p>
              </div>

              <div className="relative w-64 h-64 mx-auto my-8 bg-slate-100 rounded-full border-4 border-dashed border-primary-300 flex items-center justify-center overflow-hidden">
                <ScanFace className="w-20 h-20 text-slate-300" />
                {/* Simulated scanner line */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-2 bg-primary-500/50 shadow-[0_0_20px_rgba(14,165,233,0.8)]"
                  animate={{ y: [0, 256, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </div>

              <button onClick={handleNext} className="w-full py-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors flex justify-center items-center gap-2">
                Scan Face
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 text-center"
            >
               <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Fingerprint Setup</h2>
                <p className="text-slate-500 text-sm">Place your finger on the sensor.</p>
              </div>

              <div className="relative w-40 h-40 mx-auto my-12 flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 bg-primary-100 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.button 
                  className={`relative z-10 w-24 h-24 ${isScanning ? 'bg-primary-400' : 'bg-primary-600'} rounded-full flex items-center justify-center text-white shadow-xl shadow-primary-500/40 cursor-pointer disabled:opacity-70`}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleRegisterBiometric}
                  disabled={isScanning}
                >
                  {isScanning ? <Loader2 className="w-10 h-10 animate-spin" /> : <Fingerprint className="w-12 h-12" />}
                </motion.button>
                
                {/* Fingerprint scan animation lines */}
                <svg className="absolute inset-0 w-full h-full text-primary-500 opacity-20 pointer-events-none" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                </svg>
              </div>

              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {isScanning ? "Waiting for system biometric prompt..." : "Tap the fingerprint icon to trigger your device's hardware sensor (Touch ID / Face ID)."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Register;
