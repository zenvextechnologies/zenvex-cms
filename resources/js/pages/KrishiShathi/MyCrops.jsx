import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const MyCrops = () => {
    const activeCrops = [
        { name: 'বিআর-২৮ ধান', planted: '১৫ মার্চ, ২০২৪', icon: 'grass', growth: 75, status: 'সুস্থ', statusColor: '#CCFF00' },
        { name: 'ভুট্টা ক্ষেত', planted: '০১ এপ্রিল, ২০২৪', icon: 'agriculture', growth: 40, status: 'পর্যবেক্ষণ', statusColor: '#FF9800' },
    ];

    const history = [
        { name: 'আমন ধান', harvested: 'ডিসেম্বর ২০২৩', icon: 'grass' },
        { name: 'আলু', harvested: 'ফেব্রুয়ারি ২০২৪', icon: 'potted_plant' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - আমার ফসল" />

            <div className="space-y-8 pb-6">
                <div className="flex items-end justify-between px-1">
                    <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">
                        আমার <span className="text-[#CCFF00]">ফসল</span>
                    </h1>
                    <button className="w-12 h-12 rounded-2xl bg-[#CCFF00] text-black flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.3)] active:scale-90 transition-transform">
                        <span className="material-symbols-outlined font-black">add</span>
                    </button>
                </div>

                {/* Active Crops */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1 mb-4">
                        <div className="w-1 h-5 bg-[#CCFF00] rounded-full shadow-[0_0_8px_#CCFF00]" />
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">সক্রিয় ফসল</h2>
                    </div>

                    {activeCrops.map((crop, idx) => (
                        <div key={idx} className="rounded-[2rem] border border-white/5 p-7 hover:border-[#CCFF00]/20 transition-all group relative overflow-hidden" style={{ background: '#111' }}>
                            <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-5 group-hover:opacity-10 transition-opacity" style={{ background: crop.statusColor, filter: 'blur(30px)' }} />

                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: '#1a1a1a' }}>
                                        <span className="material-symbols-outlined text-[#CCFF00] text-2xl">{crop.icon}</span>
                                    </div>
                                    <div>
                                        <h3 className="font-black text-white text-lg leading-none">{crop.name}</h3>
                                        <p className="text-white/40 text-xs mt-1.5 uppercase tracking-widest font-bold">রোপণ তারিখ: {crop.planted}</p>
                                    </div>
                                </div>
                                <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border" style={{ color: crop.statusColor, borderColor: `${crop.statusColor}33`, background: `${crop.statusColor}11` }}>
                                    {crop.status}
                                </span>
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-[9px] text-white/30 font-black uppercase tracking-wider">বৃদ্ধি অগ্রগতি</span>
                                    <span className="text-[9px] font-black" style={{ color: crop.statusColor }}>{crop.growth}%</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full" style={{ background: '#1a1a1a' }}>
                                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${crop.growth}%`, background: crop.statusColor, boxShadow: `0 0 10px ${crop.statusColor}66` }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Crop History */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1 mb-4">
                        <div className="w-1 h-5 bg-white/20 rounded-full" />
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">ফসল ইতিহাস</h2>
                    </div>

                    {history.map((crop, idx) => (
                        <div key={idx} className="rounded-[2rem] border border-white/5 p-6 flex items-center gap-4 hover:border-white/10 transition-all" style={{ background: '#111' }}>
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center opacity-50" style={{ background: '#1a1a1a' }}>
                                <span className="material-symbols-outlined text-white text-xl">{crop.icon}</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-black text-white/60 text-base leading-none">{crop.name}</h3>
                                <p className="text-white/25 text-xs mt-1.5 uppercase tracking-widest font-bold">ফসল কাটা: {crop.harvested}</p>
                            </div>
                            <span className="material-symbols-outlined text-white/10">chevron_right</span>
                        </div>
                    ))}
                </div>
            </div>
        </KrishiLayout>
    );
};

export default MyCrops;
