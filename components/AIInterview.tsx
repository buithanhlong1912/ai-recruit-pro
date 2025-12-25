import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Video, VideoOff, Play, Square, MessageSquare } from 'lucide-react';
import { startInterviewSession } from '../services/geminiService';
import { Chat } from '@google/genai';

interface AIInterviewProps {
  jobTitle: string;
  onClose: () => void;
}

const AIInterview: React.FC<AIInterviewProps> = ({ jobTitle, onClose }) => {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Interview
  useEffect(() => {
    const init = async () => {
      try {
        const chat = startInterviewSession(jobTitle);
        setChatSession(chat);
        setIsLoading(true);
        // Start conversation
        const response = await chat.sendMessage({ message: "Bắt đầu phỏng vấn." });
        setMessages([{ role: 'ai', text: response.text || "Xin chào, tôi là AI Interviewer." }]);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    init();

    // Setup Camera
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error("Camera error:", err));
    }

    return () => {
      // Cleanup camera
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [jobTitle]);

  const handleSendMessage = async () => {
    if (!currentInput.trim() || !chatSession) return;

    const userMsg = currentInput;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setCurrentInput('');
    setIsLoading(true);

    try {
      const response = await chatSession.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'ai', text: response.text || "..." }]);
      
      // Basic Text-to-Speech simulation
      const utterance = new SpeechSynthesisUtterance(response.text || "");
      utterance.lang = 'vi-VN';
      window.speechSynthesis.speak(utterance);

    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      // Start fake recording simulation
      setIsRecording(true);
      // In a real app, SpeechRecognition API would go here
    } else {
      setIsRecording(false);
      // Simulate speech-to-text result
      setCurrentInput("Tôi có 3 năm kinh nghiệm làm việc với ReactJS và NodeJS tại công ty công nghệ.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 w-full max-w-5xl h-[85vh] rounded-2xl overflow-hidden flex shadow-2xl border border-slate-700">
        
        {/* Left: Video Area */}
        <div className="flex-1 relative bg-black flex flex-col">
          <div className="absolute top-4 left-4 bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center gap-2 animate-pulse z-10">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            REC
          </div>

          {/* Main Video (Candidate) */}
          <div className="flex-1 relative overflow-hidden">
             {isVideoOn ? (
               <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
             ) : (
               <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                 <VideoOff size={48} />
               </div>
             )}
          </div>

          {/* AI Avatar Overlay (Small) */}
          <div className="absolute top-4 right-4 w-32 h-40 bg-slate-800 rounded-lg border-2 border-blue-500 overflow-hidden shadow-lg">
            <img src="https://picsum.photos/200/300" alt="AI Interviewer" className="w-full h-full object-cover opacity-80" />
            <div className="absolute bottom-0 w-full bg-blue-600/80 text-white text-[10px] text-center py-1">
              AI Interviewer
            </div>
            {isLoading && (
               <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
               </div>
            )}
          </div>

          {/* Controls */}
          <div className="h-20 bg-slate-900 flex items-center justify-center gap-6 border-t border-slate-800">
            <button 
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-4 rounded-full transition-all ${isVideoOn ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-red-500 text-white'}`}
            >
              {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
            </button>
            
            <button 
              onClick={toggleRecording}
              className={`p-5 rounded-full transition-all ${isRecording ? 'bg-red-500 text-white scale-110 shadow-red-500/50 shadow-lg' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
            >
               {isRecording ? <Square size={24} fill="currentColor" /> : <Mic size={24} />}
            </button>

            <button 
              onClick={onClose}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
            >
              Kết thúc
            </button>
          </div>
        </div>

        {/* Right: Chat/Transcript Area */}
        <div className="w-96 bg-white border-l border-slate-200 flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <MessageSquare size={18} className="text-blue-600" />
              Hội thoại Phỏng vấn
            </h3>
            <p className="text-xs text-slate-500">{jobTitle}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-2xl rounded-bl-none text-xs text-slate-400 italic">
                    AI đang suy nghĩ...
                  </div>
               </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-200">
            <div className="relative">
              <input
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Nhập câu trả lời (hoặc dùng giọng nói)..."
                className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!currentInput.trim() || isLoading}
                className="absolute right-2 top-2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                <Play size={16} fill="currentColor" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 text-center">
              *Microphone sẽ chuyển giọng nói thành văn bản tự động.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AIInterview;
