import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const FertilizerCalculator = () => {
    const [landSize, setLandSize] = useState('');
    const [unit, setUnit] = useState('বিঘা');
    const [crop, setCrop] = useState('ধান (Rice)');
    const [calculated, setCalculated] = useState(true);

    const crops = ['ধান (Rice)', 'গম (Wheat)', 'আলু (Potato)', 'ভুট্টা (Corn)'];
    const units = ['বিঘা', 'শতাংশ', 'একর'];

    const results = [
        { name: 'ইউরিয়া', amount: '২৫', highlight: true },
        { name: 'ডিএপি', amount: '১২', highlight: false },
        { name: 'এমওপি', amount: '০৮', highlight: false },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishিShathi - সার গণনা" />

            <div className="space-y-6 pb-6">
                {/* Page Header */}
                <div className="flex items-center gap-4">
                    <button onClick={() => window.history.back()} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md text-white hover:text-[#CCFF00] hover:border-[#CCFF00]/30 transition-all">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-[32px] font-semibold text-white tracking-tight leading-10">সার গণনা</h1>
                </div>

                {/* Main Grid: Input Left, Results Right on Desktop */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    {/* Input Section */}
                    <div className="col-span-1 md:col-span-5">
                        <div className="rounded-xl p-6 border border-white/10 relative overflow-hidden" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            {/* Subtle ambient glow */}
                            <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(195,244,0,0.05)' }} />

                            {/* Crop Dropdown */}
                            <div className="mb-6 relative z-10">
                                <label className="block text-sm font-medium text-white/60 mb-2 tracking-tight">ফসল নির্বাচন করুন</label>
                                <div className="relative">
                                    <select
                                        value={crop}
                                        onChange={(e) => setCrop(e.target.value)}
                                        className="w-full border border-white/10 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:border-[#CCFF00]/50 focus:ring-1 focus:ring-[#CCFF00]/30 transition-all text-white cursor-pointer"
                                        style={{ background: '#0e0e0e' }}
                                    >
                                        {crops.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">expand_more</span>
                                </div>
                            </div>

                            {/* Land Size Input + Unit */}
                            <div className="mb-8 relative z-10">
                                <label className="block text-sm font-medium text-white/60 mb-2 tracking-tight">জমির পরিমাণ</label>
                                <div className="flex gap-4">
                                    <input
                                        type="number"
                                        value={landSize}
                                        onChange={(e) => setLandSize(e.target.value)}
                                        placeholder="0.00"
                                        step="0.01"
                                        className="flex-1 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#CCFF00]/50 focus:ring-1 focus:ring-[#CCFF00]/30 transition-all text-white placeholder:text-white/20"
                                        style={{ background: '#0e0e0e' }}
                                    />
                                    <div className="relative w-1/3">
                                        <select
                                            value={unit}
                                            onChange={(e) => setUnit(e.target.value)}
                                            className="w-full h-full border border-white/10 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:border-[#CCFF00]/50 focus:ring-1 focus:ring-[#CCFF00]/30 transition-all text-white cursor-pointer"
                                            style={{ background: '#0e0e0e' }}
                                        >
                                            {units.map(u => <option key={u} value={u}>{u}</option>)}
                                        </select>
                                        <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none text-sm">unfold_more</span>
                                    </div>
                                </div>
                            </div>

                            {/* Calculate Button */}
                            <button
                                onClick={() => setCalculated(true)}
                                className="w-full py-4 rounded-lg font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 relative z-10 hover:shadow-[0_0_15px_rgba(195,244,0,0.5)] hover:scale-[0.99] transition-all"
                                style={{ background: '#c3f400', color: '#283500' }}
                            >
                                <span className="material-symbols-outlined text-lg">calculate</span>
                                হিসাব করুন
                            </button>
                        </div>
                    </div>

                    {/* Results Section */}
                    <div className="col-span-1 md:col-span-7 flex flex-col gap-6">
                        {/* Result Card */}
                        <div className="rounded-xl p-6 border relative overflow-hidden" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(195,244,0,0.2)', boxShadow: '0 0 30px rgba(195,244,0,0.05)' }}>
                            {/* Tech-Agrarian glow effect */}
                            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-[60px] pointer-events-none" style={{ background: 'rgba(195,244,0,0.1)' }} />
                            <div className="absolute top-0 left-0 w-full h-[1px]" style={{ background: 'linear-gradient(to right, transparent, rgba(195,244,0,0.5), transparent)' }} />

                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 relative z-10 border-b border-white/5 pb-4">
                                <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined" style={{ color: '#c3f400' }}>science</span>
                                    প্রয়োজনীয় সার
                                </h2>
                                {calculated && (
                                    <span className="px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2" style={{ background: 'rgba(195,244,0,0.1)', color: '#abd600', border: '1px solid rgba(195,244,0,0.2)' }}>
                                        <span className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_5px_#c3f400]" style={{ background: '#c3f400' }} />
                                        গণনা সম্পন্ন
                                    </span>
                                )}
                            </div>

                            {/* Bento Grid for Fertilizer Types */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
                                {results.map((res, i) => (
                                    <div key={i} className="p-6 rounded-xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group hover:border-[#CCFF00]/30 transition-all" style={{ background: '#0e0e0e' }}>
                                        <div className="text-xs font-bold text-white/50 mb-3 tracking-widest uppercase">{res.name}</div>
                                        <div className={`text-[64px] leading-[72px] font-bold tracking-tight mb-1 transition-all ${res.highlight ? 'text-[#abd600] group-hover:drop-shadow-[0_0_12px_rgba(195,244,0,0.5)]' : 'text-white group-hover:text-[#abd600]'}`} style={{ letterSpacing: '-0.04em' }}>
                                            {res.amount}
                                        </div>
                                        <div className="text-base text-white/50">কেজি</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Advisory Note Box */}
                        <div className="rounded-r-xl p-5 flex gap-4 items-start border-l-2" style={{ background: '#1c1b1b', borderLeftColor: '#7df4ff' }}>
                            <span className="material-symbols-outlined mt-0.5" style={{ color: '#7df4ff', fontVariationSettings: "'FILL' 1" }}>info</span>
                            <div>
                                <h3 className="text-sm font-medium text-white mb-1 tracking-tight">পরামর্শ</h3>
                                <p className="text-sm text-white/60 leading-relaxed">এই পরিমাণগুলো একটি আনুমানিক হিসাব মাত্র। আপনার মাটির ধরন এবং বর্তমান অবস্থার ওপর ভিত্তি করে সঠিক পরিমাণের জন্য অনুগ্রহ করে স্থানীয় উপসহকারী কৃষি কর্মকর্তার সাথে পরামর্শ করুন।</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </KrishiLayout>
    );
};

export default FertilizerCalculator;
