import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const FertilizerCalculator = () => {
    const [landSize, setLandSize] = useState('');
    const [unit, setUnit] = useState('bigha');

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - সার ক্যালকুলেটর" />
            
            <div className="space-y-8">
                {/* Header Title */}
                <div className="px-2">
                    <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">
                        সার <span className="text-[#4CAF50]">ক্যালকুলেটর</span>
                    </h1>
                    <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                        আপনার জমির জন্য সঠিক সারের পরিমাণ নির্ণয় করুন
                    </p>
                </div>

                {/* Input Card */}
                <div className="mx-2 bg-[#1A1A1A] rounded-[2.5rem] p-8 border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute -left-10 -top-10 w-32 h-32 bg-[#4CAF50] opacity-5 rounded-full blur-3xl" />
                    
                    <div className="space-y-8 relative z-10">
                        {/* Land Selection */}
                        <div>
                            <label className="block text-[10px] font-black text-[#4CAF50] uppercase tracking-[0.3em] mb-4">জমির পরিমাণ</label>
                            <div className="flex gap-4">
                                <input 
                                    type="number" 
                                    value={landSize}
                                    onChange={(e) => setLandSize(e.target.value)}
                                    placeholder="০০"
                                    className="flex-1 bg-[#0D0D0D] border border-white/10 focus:border-[#4CAF50] rounded-2xl p-5 text-3xl font-black text-white outline-none transition-all placeholder:text-white/5"
                                />
                                <div className="flex bg-[#0D0D0D] rounded-2xl border border-white/10 p-1.5 h-[76px]">
                                    <button 
                                        onClick={() => setUnit('bigha')}
                                        className={`px-6 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${unit === 'bigha' ? 'bg-[#4CAF50] text-black shadow-lg' : 'text-white/30'}`}
                                    >
                                        বিঘা
                                    </button>
                                    <button 
                                        onClick={() => setUnit('decimal')}
                                        className={`px-6 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${unit === 'decimal' ? 'bg-[#4CAF50] text-black shadow-lg' : 'text-white/30'}`}
                                    >
                                        শতাংশ
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Crop Type Selection */}
                        <div>
                            <label className="block text-[10px] font-black text-[#4CAF50] uppercase tracking-[0.3em] mb-4">ফসলের ধরন</label>
                            <div className="grid grid-cols-2 gap-4">
                                {['ধান', 'আলু', 'গম', 'ভুট্টা'].map((crop, i) => (
                                    <button 
                                        key={i}
                                        className={`p-5 rounded-2xl border border-white/10 text-center transition-all ${
                                            i === 0 ? 'bg-[#4CAF50]/10 border-[#4CAF50] text-[#4CAF50]' : 'bg-[#0D0D0D] text-white/40'
                                        }`}
                                    >
                                        <span className="font-black text-xs uppercase tracking-widest">{crop}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Calculate Button */}
                        <button className="w-full h-16 bg-[#4CAF50] text-black rounded-2xl font-black text-sm uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(76,175,80,0.3)] active:scale-95 transition-transform">
                            হিসাব করুন
                        </button>
                    </div>
                </div>

                {/* Results Section */}
                <div className="px-2 space-y-4 pb-8">
                    <h2 className="font-black text-white text-xs uppercase tracking-[0.2em] px-2 mb-6 border-l-4 border-[#4CAF50]">প্রয়োজনীয় সার (কেজি)</h2>
                    
                    {[
                        { name: 'ইউরিয়া', value: '১২.৫', color: '#4CAF50' },
                        { name: 'টিএসপি', value: '৮.০', color: '#2979FF' },
                        { name: 'এমওপি', value: '৫.৫', color: '#F57C00' },
                    ].map((res, i) => (
                        <div key={i} className="bg-[#1A1A1A] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-5">
                                <div className="w-1.5 h-10 rounded-full" style={{ backgroundColor: res.color }} />
                                <h4 className="font-black text-white text-base tracking-tight">{res.name}</h4>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-black text-white leading-none">{res.value}</span>
                                <span className="text-xs font-black text-[#4CAF50] uppercase ml-1 tracking-widest">কেজি</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </KrishiLayout>
    );
};

export default FertilizerCalculator;
