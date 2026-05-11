import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const VoiceQA = () => {
    const [isListening, setIsListening] = useState(false);

    const recentQA = {
        question: 'ধানের পাতার আগা হলুদ হয়ে যাচ্ছে কেন?',
        answer: 'বোরো ধানের পাতা হলুদ হওয়ার প্রধান কারণ হতে পারে নাইট্রোজেনের অভাব বা পাতা ঝলসানো রোগ। জমিতে পর্যাপ্ত ইউরিয়া সার প্রয়োগ করুন। যদি পাতায় দাগ থাকে, তবে অনুমোদিত ছত্রাকনাশক স্প্রে করতে পারেন।',
    };

    const recentQuestions = [
        'টমেটো গাছে পোকা লেগেছে...',
        'আজকের আবহাওয়া কেমন?',
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - কণ্ঠ প্রশ্ন ও উত্তর" />

            <div className="space-y-8 pb-6">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none px-1">
                    কণ্ঠ প্রশ্ন <span className="text-[#CCFF00]">ও উত্তর</span>
                </h1>

                {/* Mic Button */}
                <div className="flex flex-col items-center py-10 gap-8">
                    <div className="relative">
                        <div className={`absolute inset-0 rounded-full bg-[#CCFF00] blur-[60px] transition-all duration-1000 ${isListening ? 'opacity-30 scale-150' : 'opacity-10 scale-100'}`} />
                        <button
                            onClick={() => setIsListening(!isListening)}
                            className={`relative w-40 h-40 rounded-full border-[6px] flex items-center justify-center transition-all duration-500 active:scale-90 ${
                                isListening
                                    ? 'bg-red-600 border-red-500/30 shadow-[0_0_60px_rgba(239,68,68,0.5)]'
                                    : 'bg-[#111] border-[#CCFF00]/20 shadow-[0_0_50px_rgba(204,255,0,0.15)] hover:border-[#CCFF00]/40'
                            }`}
                        >
                            <span className={`material-symbols-outlined transition-colors duration-500 ${isListening ? 'text-white' : 'text-[#CCFF00]'}`} style={{ fontSize: '60px', fontVariationSettings: "'FILL' 1" }}>
                                {isListening ? 'stop_circle' : 'mic'}
                            </span>
                            {isListening && <div className="absolute inset-[-10px] rounded-full border-2 border-red-500 animate-ping opacity-30" />}
                        </button>
                    </div>

                    <span className={`font-black text-[10px] uppercase tracking-[0.4em] ${isListening ? 'text-red-400 animate-pulse' : 'text-white/40'}`}>
                        {isListening ? 'আমি শুনছি...' : 'কথা বলতে টিপুন'}
                    </span>

                    {/* Waveform */}
                    <div className="flex gap-1.5 h-10 items-center">
                        {Array.from({ length: 16 }).map((_, i) => (
                            <div
                                key={i}
                                className={`w-1 rounded-full bg-[#CCFF00] transition-all duration-150 ${isListening ? 'animate-wave' : 'opacity-15'}`}
                                style={{
                                    height: isListening ? `${8 + Math.random() * 28}px` : '4px',
                                    animationDelay: `${i * 0.06}s`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Latest Q&A */}
                <div className="rounded-[2rem] border border-white/5 p-7 space-y-5" style={{ background: '#111' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#CCFF00] text-xl">person</span>
                        </div>
                        <h3 className="font-black text-white/80 text-sm leading-snug">আপনার প্রশ্ন</h3>
                    </div>
                    <p className="text-white font-bold text-base leading-snug pl-1 border-l-2 border-[#CCFF00]/50 ml-1 pl-4">{recentQA.question}</p>

                    <div className="rounded-2xl p-5 space-y-3" style={{ background: '#1a1a1a' }}>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#CCFF00] text-base">smart_toy</span>
                            <span className="text-[9px] font-black text-[#CCFF00]/60 uppercase tracking-widest">এআই পরামর্শ</span>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">{recentQA.answer}</p>
                    </div>
                </div>

                {/* Recent Questions */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1 mb-4">
                        <div className="w-1 h-5 bg-white/20 rounded-full" />
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">সাম্প্রতিক প্রশ্ন</h2>
                    </div>
                    {recentQuestions.map((q, idx) => (
                        <button key={idx} className="w-full rounded-[1.5rem] border border-white/5 px-6 py-4 flex items-center justify-between text-left hover:border-white/10 transition-all group" style={{ background: '#111' }}>
                            <span className="text-white/50 text-sm font-bold group-hover:text-white transition-colors">{q}</span>
                            <span className="material-symbols-outlined text-white/10 group-hover:text-[#CCFF00] transition-colors">arrow_forward</span>
                        </button>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes wave {
                    0%, 100% { transform: scaleY(0.4); }
                    50% { transform: scaleY(1.6); }
                }
                .animate-wave { animation: wave 0.9s ease-in-out infinite; }
            `}} />
        </KrishiLayout>
    );
};

export default VoiceQA;
