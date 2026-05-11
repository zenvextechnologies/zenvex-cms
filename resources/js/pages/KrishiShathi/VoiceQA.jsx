import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const VoiceQA = () => {
    const [isListening, setIsListening] = useState(false);

    const recentQuestions = [
        'টমেটো গাছে পোকা লেগেছে...',
        'আজকের আবহাওয়া কেমন?',
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ভয়েস প্রশ্ন ও উত্তর" />

            <div className="flex flex-col items-center max-w-4xl mx-auto w-full pb-6">

                {/* Active Voice Area */}
                <section className="w-full flex flex-col items-center justify-center py-12">
                    {/* Pulsing Mic Button */}
                    <button
                        onClick={() => setIsListening(!isListening)}
                        className={`w-32 h-32 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200 shadow-lg relative group ${
                            isListening
                                ? 'bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.5)]'
                                : 'shadow-[0_0_20px_rgba(204,255,0,0.3)]'
                        }`}
                        style={{ background: isListening ? undefined : '#c3f400' }}
                    >
                        <div className={`absolute inset-0 rounded-full border-2 opacity-50 scale-110 ${isListening ? 'border-red-500 animate-ping' : 'border-[#c3f400]'}`} />
                        <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings: "'FILL' 1", color: isListening ? 'white' : '#283500' }}>
                            {isListening ? 'stop_circle' : 'mic'}
                        </span>
                    </button>

                    <p className={`text-sm font-medium uppercase tracking-wider mt-6 ${isListening ? 'text-red-400 animate-pulse' : 'text-white/50'}`}>
                        {isListening ? 'আমি শুনছি...' : 'বলতে ট্যাপ করুন'}
                    </p>

                    {/* Soundwave Feedback */}
                    <div className="flex items-center gap-1 mt-8 h-8">
                        {[2, 4, 8, 5, 3].map((h, i) => (
                            <div
                                key={i}
                                className={`w-1 rounded-full transition-all duration-300 ${isListening ? 'animate-wave' : ''}`}
                                style={{
                                    height: isListening ? `${8 + Math.random() * 24}px` : `${h * 4}px`,
                                    background: '#c3f400',
                                    opacity: isListening ? 1 : 0.3 + (h / 10),
                                    boxShadow: h === 8 ? '0 0 8px #c3f400' : 'none',
                                    animationDelay: `${i * 0.1}s`,
                                }}
                            />
                        ))}
                    </div>
                </section>

                {/* Chat Interface (Transcript Area) */}
                <section className="w-full mt-4 flex flex-col gap-4">
                    {/* User Message (Right Aligned) */}
                    <div className="flex justify-end w-full">
                        <div className="rounded-2xl rounded-tr-sm p-4 max-w-[80%] border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            <p className="text-base text-white leading-relaxed">বোরো ধানের পাতা হলুদ হয়ে যাচ্ছে, কী করব?</p>
                        </div>
                    </div>

                    {/* AI Response (Left Aligned with accent border) */}
                    <div className="flex justify-start w-full">
                        <div className="rounded-2xl rounded-tl-sm p-4 max-w-[90%] border border-white/10 border-l-2" style={{ background: '#1c1b1b', borderLeftColor: '#c3f400' }}>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-sm" style={{ color: '#c3f400' }}>robot_2</span>
                                <span className="text-xs font-bold uppercase tracking-[0.1em]" style={{ color: '#c3f400' }}>কৃষিসাথী এআই</span>
                            </div>
                            <p className="text-base text-white leading-relaxed">বোরো ধানের পাতা হলুদ হওয়ার প্রধান কারণ হতে পারে নাইট্রোজেনের অভাব বা পাতা ঝলসানো রোগ। জমিতে পর্যাপ্ত ইউরিয়া সার প্রয়োগ করুন। যদি পাতায় দাগ থাকে, তবে অনুমোদিত ছত্রাকনাশক স্প্রে করতে পারেন।</p>
                            <div className="mt-3 flex gap-2">
                                <button className="px-3 py-1 rounded-full border border-white/10 text-xs font-medium text-white/60 flex items-center gap-1 hover:bg-white/5 transition-colors">
                                    <span className="material-symbols-outlined text-[14px]">volume_up</span> শুনুন
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recent History */}
                <section className="w-full mt-12">
                    <h2 className="text-2xl font-semibold text-white mb-4">সাম্প্রতিক প্রশ্ন</h2>
                    <div className="flex flex-col gap-3">
                        {recentQuestions.map((q, idx) => (
                            <div key={idx} className="p-4 rounded-xl flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                                <div className="flex items-center gap-3 truncate">
                                    <span className="material-symbols-outlined text-white/50">history</span>
                                    <p className="text-base text-white truncate">{q}</p>
                                </div>
                                <span className="material-symbols-outlined text-white/50">chevron_right</span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes wave {
                    0%, 100% { transform: scaleY(0.5); }
                    50% { transform: scaleY(1.5); }
                }
                .animate-wave { animation: wave 0.8s ease-in-out infinite; }
            `}} />
        </KrishiLayout>
    );
};

export default VoiceQA;
