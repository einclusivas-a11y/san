
import React, { useState, useEffect, useRef } from 'react';
import { geminiLive } from '../services/geminiLiveService';

const VoiceAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState<string>('');
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleAssistant = async () => {
    if (isActive) {
      geminiLive.disconnect();
      setIsActive(false);
      setTranscription('');
    } else {
      setIsActive(true);
      try {
        await geminiLive.connect({
          onOpen: () => console.log('Ecosi connected'),
          onClose: () => setIsActive(false),
          onAudioData: () => {},
          onTranscription: (text, isUser) => {
            setTranscription(text);
            setIsUserSpeaking(isUser);
          },
          onInterrupted: () => {
            setTranscription('Interrumpido...');
          },
          onError: (err) => {
            console.error(err);
            setIsActive(false);
          }
        });
      } catch (err) {
        console.error('Failed to start mic', err);
        setIsActive(false);
      }
    }
  };

  return (
    <div className="fixed bottom-32 left-6 z-50">
      <div className="flex flex-col items-start gap-3">
        {isActive && (
          <div className="glass-card rounded-2xl p-4 max-w-[240px] shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1 items-center">
                <span className={`size-1.5 rounded-full bg-primary ${isActive ? 'animate-pulse' : ''}`}></span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Ecosi en línea</span>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic">
              {transcription || "¿En qué puedo ayudarte hoy?"}
            </p>
          </div>
        )}
        
        <div className="flex flex-col items-center gap-2">
            <button 
                onClick={toggleAssistant}
                className={`size-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 ${
                    isActive 
                    ? 'bg-rose-500 border-rose-400 text-white animate-pulse' 
                    : 'bg-primary border-primary/20 text-white'
                }`}
            >
                <span className="material-symbols-outlined text-3xl">
                    {isActive ? 'mic_off' : 'record_voice_over'}
                </span>
            </button>
            <span className="bg-white/80 dark:bg-slate-800 px-3 py-1 rounded-full border border-primary/20 shadow-lg text-primary dark:text-emerald-400 text-[10px] font-black uppercase tracking-tighter">
                {isActive ? 'Detener' : 'Hablar con Ecosi'}
            </span>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
