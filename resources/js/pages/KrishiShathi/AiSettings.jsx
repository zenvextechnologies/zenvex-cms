import React, { useState, useEffect } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const AiSettings = () => {
    const [apiUrl, setApiUrl] = useState(localStorage.getItem('ai_api_url') || 'https://api.longcat.chat/openai/v1/chat/completions');
    const [apiKey, setApiKey] = useState(localStorage.getItem('ai_api_key') || 'ak_2uG3XM4WA50z33g2zs8c82Qx1EX0o');
    const [modelName, setModelName] = useState(localStorage.getItem('ai_model_name') || 'LongCat-Flash-Chat');
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        localStorage.setItem('ai_api_url', apiUrl);
        localStorage.setItem('ai_api_key', apiKey);
        localStorage.setItem('ai_model_name', modelName);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - এআই সেটিংস" />

            <div className="max-w-2xl mx-auto w-full pb-12">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#CCFF00]/10 flex items-center justify-center border border-[#CCFF00]/20">
                        <span className="material-symbols-outlined text-[#CCFF00]">smart_toy</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white uppercase tracking-tight">এআই সেটিংস</h2>
                        <p className="text-xs text-white/40 uppercase font-black tracking-widest mt-1">আপনার এআই চ্যাট কনফিগারেশন পরিবর্তন করুন</p>
                    </div>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                    <div className="p-8 rounded-[2.5rem] border border-white/10 space-y-6" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                        {/* API URL */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">API URL</label>
                            <input
                                type="text"
                                value={apiUrl}
                                onChange={(e) => setApiUrl(e.target.value)}
                                className="w-full bg-[#080808] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#CCFF00] focus:ring-0 transition-all outline-none"
                                placeholder="https://api.example.com/v1/chat/completions"
                            />
                        </div>

                        {/* API Key */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">API Key</label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="w-full bg-[#080808] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#CCFF00] focus:ring-0 transition-all outline-none"
                                placeholder="Enter your API key"
                            />
                        </div>

                        {/* Model Name */}
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">Model Name</label>
                            <input
                                type="text"
                                value={modelName}
                                onChange={(e) => setModelName(e.target.value)}
                                className="w-full bg-[#080808] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#CCFF00] focus:ring-0 transition-all outline-none"
                                placeholder="e.g. gpt-4, LongCat-Flash-Chat"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-5 bg-[#CCFF00] text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_10px_30px_-10px_rgba(204,255,0,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                    >
                        {isSaved ? (
                            <>
                                <span className="material-symbols-outlined">check_circle</span>
                                সফলভাবে সংরক্ষিত
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined font-bold">save</span>
                                সেটিংস সংরক্ষণ করুন
                            </>
                        )}
                    </button>
                </form>

                {/* Info Card */}
                <div className="mt-12 p-6 rounded-3xl border border-[#CCFF00]/10 bg-[#CCFF00]/5 flex gap-4">
                    <span className="material-symbols-outlined text-[#CCFF00]">info</span>
                    <p className="text-[10px] text-[#CCFF00]/70 uppercase font-black leading-relaxed tracking-widest">
                        এই সেটিংসগুলো আপনার ব্রাউজারে সংরক্ষিত থাকবে এবং এআই চ্যাটের জন্য ব্যবহৃত হবে। আপনার এপিআই কি কারো সাথে শেয়ার করবেন না।
                    </p>
                </div>
            </div>
        </KrishiLayout>
    );
};

export default AiSettings;
