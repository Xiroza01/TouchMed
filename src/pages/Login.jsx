import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, Loader2 } from 'lucide-react';
import { base64URLStringToBuffer, bufferToBase64URLString } from '../utils/webauthn';

const Login = () => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLoginBiometric = async () => {
    setError(null);
    try {
      const existingUsers = JSON.parse(localStorage.getItem('touchmed_users') || '[]');
      if (existingUsers.length === 0) {
        setError("No biometric profiles found. Please register first.");
        return;
      }

      setIsAuthenticating(true);
      const challenge = window.crypto.getRandomValues(new Uint8Array(32));

      const allowCredentials = existingUsers.map(user => ({
        id: base64URLStringToBuffer(user.credentialId),
        type: 'public-key',
      }));

      const publicKeyCredentialRequestOptions = {
        challenge: challenge,
        allowCredentials: allowCredentials,
        userVerification: 'required',
        timeout: 60000,
      };

      const assertion = await navigator.credentials.get({
        publicKey: publicKeyCredentialRequestOptions
      });

      // If we get here, the hardware sensor successfully verified the user!
      // Identify WHO logged in based on the matched fingerprint
      const matchedCredentialId = bufferToBase64URLString(assertion.rawId);
      const matchedUser = existingUsers.find(u => u.credentialId === matchedCredentialId);

      setIsAuthenticating(false);
      localStorage.setItem('touchmed_authenticated', 'true');
      localStorage.setItem('touchmed_current_user', matchedUser ? matchedUser.name : 'Unknown User');
      navigate('/');
    } catch (err) {
      setIsAuthenticating(false);
      console.error("Biometric login failed:", err);
      setError("Authentication failed or cancelled.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2rem] shadow-xl p-10 border border-slate-100 text-center"
      >
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent mb-2">
          TouchMed
        </h1>
        <p className="text-slate-500 mb-8">Authenticate to access your health records</p>

        <div className="relative w-40 h-40 mx-auto my-8 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 bg-primary-50 rounded-full"
            animate={isAuthenticating ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.button 
            className={`relative z-10 w-28 h-28 ${isAuthenticating ? 'bg-primary-400' : 'bg-primary-600'} rounded-full flex items-center justify-center text-white shadow-xl shadow-primary-500/40 hover:bg-primary-700 transition-colors disabled:opacity-70`}
            whileTap={{ scale: 0.95 }}
            onClick={handleLoginBiometric}
            disabled={isAuthenticating}
          >
            {isAuthenticating ? <Loader2 className="w-12 h-12 animate-spin" /> : <Fingerprint className="w-14 h-14" />}
          </motion.button>
        </div>

        {error ? (
          <div className="text-red-500 text-sm mb-6 bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        ) : (
          <p className="text-slate-500 text-sm mb-6">
            {isAuthenticating ? "Waiting for system biometric prompt..." : "Tap the fingerprint to log in"}
          </p>
        )}

        <button 
          onClick={() => navigate('/register')}
          className="text-primary-600 font-medium text-sm hover:underline"
        >
          Don't have an account? Register Profile
        </button>
      </motion.div>
    </div>
  );
};

export default Login;
