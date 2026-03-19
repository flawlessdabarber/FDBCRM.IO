import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Send, X } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface OrbVisualizerProps {
  onGenerateDraft: (draft: string) => void;
}

export const OrbVisualizer: React.FC<OrbVisualizerProps> = ({ onGenerateDraft }) => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [prompt, setPrompt] = useState("");

  const handleAssistantClick = () => {
    setShowChat(!showChat);
  };

  const generateDraft = async () => {
    if (!prompt) return;
    setIsProcessing(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a professional email or text for a commercial loan broker. 
        Context: ${prompt}. 
        Keep it concise, professional, and focused on moving the deal forward.`,
      });
      
      if (response.text) {
        onGenerateDraft(response.text);
        setPrompt("");
        setShowChat(false);
      }
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-panel rounded-2xl p-4 w-80 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-brand-blue">AI Assistant</h3>
              <button onClick={() => setShowChat(false)} className="text-white/50 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Draft an email to John Doe..."
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-purple h-24 resize-none"
            />
            <button
              onClick={generateDraft}
              disabled={isProcessing}
              className="w-full mt-3 bg-brand-purple text-white font-bold py-2 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-brand-purple/90 transition-colors disabled:opacity-50"
            >
              {isProcessing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Mic size={16} />
                </motion.div>
              ) : (
                <>
                  <Send size={16} />
                  Generate Draft
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative group">
        <motion.button
          onClick={handleAssistantClick}
          className="relative w-20 h-20 rounded-full bg-brand-dark flex items-center justify-center shadow-[0_0_30px_rgba(112,0,255,0.3)] overflow-hidden border border-brand-purple/30"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Animated Gradient Background */}
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-brand-purple)_0%,_transparent_70%)] opacity-20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Orb Waveform Animation */}
          <div className="relative flex items-center justify-center gap-1.5 h-8">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-brand-blue rounded-full shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                animate={{
                  height: isProcessing ? [4, 32, 4] : [8, 16, 8],
                  opacity: isProcessing ? [0.5, 1, 0.5] : 0.8,
                }}
                transition={{
                  duration: isProcessing ? 0.4 : 1.2,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
          
          {/* Outer Pulse Rings */}
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border border-brand-purple/20"
              animate={{
                scale: [1, 1.8],
                opacity: [0.3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 1,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.button>
        
        {!showChat && (
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-brand-gray px-3 py-1 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
            Ask AI to draft emails
          </div>
        )}
      </div>
    </div>
  );
};
