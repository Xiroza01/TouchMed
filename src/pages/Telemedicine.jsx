import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, User, Send, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
  { code: 'en-US', name: 'English (US)' },
  { code: 'es-ES', name: 'Spanish' },
  { code: 'hi-IN', name: 'Hindi' },
  { code: 'fr-FR', name: 'French' },
  { code: 'zh-CN', name: 'Mandarin' }
];

const Telemedicine = () => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I am Dr. AI Assistant. Please describe your symptoms and I will help you.' }
  ]);
  const [input, setInput] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [showChat, setShowChat] = useState(true);
  
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    // Start webcam
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error("Webcam access denied.", err));
    }

    // Cleanup tracks on unmount to turn off camera light
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      window.speechSynthesis.cancel(); // Stop speaking if unmounted
    };
  }, []);

  const endCall = () => {
    setIsCallActive(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop()); // explicitly kill camera
    }
    window.speechSynthesis.cancel();
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    
    // Simulate AI thinking
    setTimeout(() => {
      let aiResponseText = "I see. Based on those symptoms, I recommend resting and monitoring your vitals. Let me schedule a follow-up.";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('headache')) {
        aiResponseText = "Headaches can be caused by stress or dehydration. Please drink plenty of water and rest in a dark room.";
      } else if (lowerInput.includes('chest')) {
        aiResponseText = "Chest pain is serious. Based on our earlier analysis, I am immediately notifying the nearby Cardiology center. Please remain calm.";
      } else if (lowerInput.includes('fever')) {
        aiResponseText = "A fever indicates your body is fighting an infection. Please take paracetamol and check your temperature again in 4 hours.";
      }

      const aiMessage = { id: Date.now() + 1, sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
      
      speakResponse(aiResponseText);
    }, 1000);

    setInput('');
  };

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage;
      
      // Attempt to find a native voice for the selected language
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang === selectedLanguage || v.lang.startsWith(selectedLanguage.split('-')[0]));
      if (voice) {
        utterance.voice = voice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Preload voices
  useEffect(() => {
    window.speechSynthesis.getVoices();
  }, []);

  if (!isCallActive) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
        <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-4">
          <PhoneOff className="w-10 h-10 text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Call Ended</h2>
        <p className="text-slate-500 mt-2">The camera has been disconnected. Your AI consultation summary will be saved to your records.</p>
        <button 
          onClick={() => window.history.back()}
          className="mt-6 px-6 py-3 bg-primary-600 text-white rounded-xl font-medium shadow-lg hover:bg-primary-700"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="h-full bg-slate-900 relative flex flex-col md:flex-row overflow-hidden">
      
      {/* Video Area */}
      <div className="flex-1 relative bg-slate-800 flex items-center justify-center">
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-medium">AI Live Consultation</span>
        </div>

        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700">
          <Globe className="w-4 h-4 text-primary-400" />
          <select 
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-transparent text-white text-sm focus:outline-none appearance-none cursor-pointer pr-4"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code} className="bg-slate-800">{lang.name}</option>
            ))}
          </select>
        </div>

        <div className="text-center text-slate-400 z-10">
          <motion.div 
            animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 0 0 rgba(56, 189, 248, 0)", "0 0 0 20px rgba(56, 189, 248, 0.1)", "0 0 0 0 rgba(56, 189, 248, 0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-32 h-32 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center relative"
          >
            <span className="text-4xl relative z-10">🤖</span>
          </motion.div>
          <h2 className="text-2xl font-medium text-white">Dr. AI Assistant</h2>
          <p className="text-primary-400 mt-1">Analyzing Symptoms & Vitals</p>
        </div>

        {/* Local Video (Webcam) */}
        <div className="absolute bottom-24 md:bottom-6 right-4 md:right-6 w-28 h-40 md:w-48 md:h-64 bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700 z-20">
          {isVideoOn ? (
             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-800">
               <User className="w-10 h-10 text-slate-500" />
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-900/80 backdrop-blur-md p-3 md:p-4 rounded-full border border-slate-700 z-30">
          <button 
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`p-3 md:p-4 rounded-full ${isAudioOn ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500 text-white hover:bg-red-600'} transition-colors`}
          >
            {isAudioOn ? <Mic className="w-5 h-5 md:w-6 md:h-6" /> : <MicOff className="w-5 h-5 md:w-6 md:h-6" />}
          </button>
          <button 
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-3 md:p-4 rounded-full ${isVideoOn ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500 text-white hover:bg-red-600'} transition-colors`}
          >
            {isVideoOn ? <Video className="w-5 h-5 md:w-6 md:h-6" /> : <VideoOff className="w-5 h-5 md:w-6 md:h-6" />}
          </button>
          <button 
            onClick={() => setShowChat(!showChat)}
            className={`md:hidden p-3 rounded-full ${showChat ? 'bg-primary-600 text-white' : 'bg-slate-700 text-white'} transition-colors`}
          >
            <MessageSquare className="w-5 h-5" />
          </button>
          <button 
            onClick={endCall}
            className="p-3 md:p-4 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors ml-2"
          >
            <PhoneOff className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>

      {/* AI Chat Area */}
      <AnimatePresence>
        {(showChat || window.innerWidth > 768) && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: window.innerWidth > 768 ? 400 : '100%', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className={`bg-white h-full flex flex-col border-l border-slate-200 ${window.innerWidth <= 768 ? 'absolute inset-0 z-40' : ''}`}
          >
            {/* Mobile Chat Header */}
            <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-100 bg-white">
              <h3 className="font-bold text-slate-900">AI Consultation Chat</h3>
              <button onClick={() => setShowChat(false)} className="text-slate-500">Close</button>
            </div>

            <div className="p-4 border-b border-slate-100 hidden md:block">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary-600" />
                Live Transcript & Analysis
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.sender === 'user' 
                      ? 'bg-slate-900 text-white rounded-tr-sm' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm shadow-sm'
                  }`}>
                    {msg.sender === 'ai' && <p className="text-xs font-bold text-primary-600 mb-1 flex items-center gap-1">🤖 Dr. AI</p>}
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white border-t border-slate-100">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your symptoms here..." 
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-sm"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
              <p className="text-[10px] text-center text-slate-400 mt-3 flex items-center justify-center gap-1">
                <Globe className="w-3 h-3" /> Responses are spoken aloud automatically.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Telemedicine;
