import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const VoiceQA = () => {
    const [isListening, setIsListening] = useState(false);

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ভয়েস সহায়তা" />
            
            <div className="space-y-12 pb-12">
                {/* Header Title */}
                <div className="px-2 text-center mt-6">
                    <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">
                        ভয়েস <span className="text-[#4CAF50]">সহায়তা</span>
                    </h1>
                    <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">
                        আপনার সমস্যাটি আমাদের মুখে বলুন
                    </p>
                </div>

                {/* Microphone Visualizer Section */}
                <div className="flex flex-col items-center justify-center relative py-12">
                    {/* Glowing Aura */}
                    <div className={`absolute w-72 h-72 rounded-full bg-[#4CAF50]/10 blur-[80px] transition-all duration-1000 ${isListening ? 'scale-125 opacity-100' : 'scale-75 opacity-50'}`} />
                    
                    <button 
                        onClick={() => setIsListening(!isListening)}
                        className={`relative w-48 h-48 rounded-full border-4 flex items-center justify-center transition-all duration-500 active:scale-90 group ${
                            isListening 
                            ? 'bg-red-600 border-red-600 shadow-[0_0_60px_rgba(220,38,38,0.4)]' 
                            : 'bg-[#1A1A1A] border-[#4CAF50] shadow-[0_0_40px_rgba(76,175,80,0.2)]'
                        }`}
                    >
                        <span className={`material-symbols-outlined text-7xl transition-colors duration-500 ${isListening ? 'text-white' : 'text-[#4CAF50]'}`}>
                            {isListening ? 'stop' : 'mic'}
                        </span>
                        
                        {/* Pulse Ring */}
                        {isListening && (
                            <div className="absolute inset-0 rounded-full border-4 border-red-600 animate-ping opacity-50" />
                        )}
                    </button>

                    <div className="mt-12 flex flex-col items-center gap-6">
                        <span className={`font-black text-xs uppercase tracking-[0.4em] transition-all duration-500 ${isListening ? 'text-red-500' : 'text-[#4CAF50]'}`}>
                            {isListening ? 'আমি শুনছি...' : 'টাচ করে কথা বলুন'}
                        </span>
                        
                        {/* Waveform Animation */}
                        <div className="flex gap-1.5 h-10 items-center">
                            {[...Array(12)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className={`w-1.5 rounded-full bg-[#4CAF50] transition-all duration-300 ${isListening ? 'animate-wave' : 'h-2 opacity-20'}`}
                                    style={{ 
                                        height: isListening ? `${10 + Math.random() * 30}px` : '8px',
                                        animationDelay: `${i * 0.1}s` 
                                    }} 
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI Response Card (Placeholder for demonstration) */}
                <div className={`mx-2 p-8 rounded-[2.5rem] bg-[#1A1A1A] border border-white/5 transition-all duration-700 ${isListening ? 'opacity-20 blur-sm scale-95' : 'opacity-100'}`}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#4CAF50] text-xl">smart_toy</span>
                        </div>
                        <h3 className="font-black text-white text-[10px] uppercase tracking-widest">এআই পরামর্শ</h3>
                    </div>
                    <p className="text-zinc-300 font-medium leading-relaxed italic">
                        "আপনার ধানের জমির পাতায় লালচে ভাব দেখা দিলে প্রতি লিটার পানিতে ২ গ্রাম পটাশ সার মিশিয়ে স্প্রে করুন।"
                    </p>
                    <div className="mt-8 flex gap-3">
                        <button className="flex-1 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold text-white hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined text-sm">volume_up</span>
                            শুনিয়ে দিন
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes wave {
                    0%, 100% { transform: scaleY(0.5); }
                    50% { transform: scaleY(1.5); }
                }
                .animate-wave {
                    animation: wave 0.8s infinite ease-in-out;
                }
            `}} />
        </KrishiLayout>
    );
};

export default VoiceQA;
