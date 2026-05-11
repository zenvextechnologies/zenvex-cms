import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const FertilizerCalculator = () => {
    const [landSize, setLandSize] = useState('');
    const [unit, setUnit] = useState('bigha');
    const [crop, setCrop] = useState('ধান');

    const crops = ['ধান', 'আলু', 'গম', 'ভুট্টা', 'টমেটো'];

    const results = [
        { name: 'ইউরিয়া', amount: '১২.৫', icon: 'science', color: '#CCFF00' },
        { name: 'টিএসপি', amount: '৮.০', icon: 'water_drop', color: '#00E5FF' },
        { name: 'এমওপি', amount: '৫.৫', icon: 'potted_plant', color: '#FF9800' },
        { name: 'জিপসাম', amount: '৩.৫', icon: 'grain', color: '#E040FB' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - সার ক্যালকুলেটর" />

            <div className="space-y-8 pb-6">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none px-1">
                    সার <span className="text-[#CCFF00]">ক্যালকুলেটর</span>
                </h1>

                {/* Input Card */}
                <div className="rounded-[2.5rem] border border-white/5 p-8 space-y-8" style={{ background: '#111' }}>
                    {/* Land Size */}
                    <div className="space-y-4">
                        <label className="block text-[10px] font-black text-[#CCFF00] uppercase tracking-[0.3em]">জমির পরিমাণ</label>
                        <div className="flex gap-3">
                            <input
                                type="number"
                                value={landSize}
                                onChange={(e) => setLandSize(e.target.value)}
                                placeholder="০"
                                className="flex-1 rounded-2xl px-6 py-4 text-3xl font-black text-white outline-none border border-white/5 focus:border-[#CCFF00]/30 transition-all placeholder:text-white/10"
                                style={{ background: '#080808' }}
                            />
                            <div className="flex rounded-2xl border border-white/5 p-1.5 gap-1" style={{ background: '#080808' }}>
                                {['bigha', 'decimal'].map((u) => (
                                    <button
                                        key={u}
                                        onClick={() => setUnit(u)}
                                        className={`px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${unit === u ? 'bg-[#CCFF00] text-black shadow-[0_4px_15px_rgba(204,255,0,0.3)]' : 'text-white/30'}`}
                                    >
                                        {u === 'bigha' ? 'বিঘা' : 'শতাংশ'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Crop Type */}
                    <div className="space-y-4">
                        <label className="block text-[10px] font-black text-[#CCFF00] uppercase tracking-[0.3em]">ফসলের ধরন</label>
                        <div className="flex flex-wrap gap-2">
                            {crops.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setCrop(c)}
                                    className={`px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all border ${crop === c ? 'bg-[#CCFF00]/10 border-[#CCFF00]/40 text-[#CCFF00]' : 'border-white/5 text-white/30 hover:border-white/10'}`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="w-full h-16 bg-[#CCFF00] text-black rounded-2xl font-black text-sm uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(204,255,0,0.3)] hover:brightness-110 active:scale-[0.98] transition-all">
                        হিসাব করুন
                    </button>
                </div>

                {/* Results */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 px-1 mb-4">
                        <span className="material-symbols-outlined text-[#CCFF00] text-lg">science</span>
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">প্রয়োজনীয় সার</h2>
                    </div>

                    {results.map((res, i) => (
                        <div key={i} className="rounded-[2rem] border border-white/5 px-7 py-6 flex items-center justify-between group hover:border-white/10 transition-all" style={{ background: '#111' }}>
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: '#1a1a1a' }}>
                                    <span className="material-symbols-outlined text-xl" style={{ color: res.color }}>{res.icon}</span>
                                </div>
                                <span className="font-black text-white text-lg">{res.name}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-black text-white">{res.amount}</span>
                                <span className="text-xs font-black ml-1.5 uppercase tracking-widest" style={{ color: res.color }}>কেজি</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </KrishiLayout>
    );
};

export default FertilizerCalculator;
