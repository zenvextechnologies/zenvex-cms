import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const MyCrops = () => {
    const crops = [
        { name: 'বিআর-২৮ ধান', location: 'প্লট-০৪, উত্তর মাঠ', growth: '৮৫%', status: 'Healthy', color: '#CCFF00' },
        { name: 'ডায়মন্ড আলু', location: 'প্লট-০২, পশ্চিম মাঠ', growth: '৪৫%', status: 'Watch', color: '#F57C00' },
        { name: 'মিষ্টি কুমড়া', location: 'প্লট-০৭, দক্ষিণ মাঠ', growth: '২০%', status: 'Healthy', color: '#CCFF00' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - আমার ফসল" />
            
            <div className="space-y-10 pb-12">
                {/* Header Title */}
                <div className="px-2 flex justify-between items-end mt-6">
                    <div>
                        <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">
                            আমার <span className="text-[#CCFF00]">ফসল</span>
                        </h1>
                        <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                            আপনার খামারের রিয়েল-টাইম তথ্য
                        </p>
                    </div>
                    <button className="w-14 h-14 rounded-2xl bg-[#CCFF00] text-black flex items-center justify-center shadow-[0_0_25px_rgba(204,255,0,0.3)] active:scale-90 transition-transform">
                        <span className="material-symbols-outlined font-black">add</span>
                    </button>
                </div>

                {/* Summary Grid */}
                <div className="grid grid-cols-2 gap-4 px-2">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] flex flex-col gap-2">
                        <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">মোট জমি</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black text-white">১২.৫</span>
                            <span className="text-xs font-black text-[#CCFF00] uppercase">বিঘা</span>
                        </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] flex flex-col gap-2">
                        <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">সক্রিয় প্লট</span>
                        <span className="text-2xl font-black text-white">০৩টি</span>
                    </div>
                </div>

                {/* Crops List */}
                <div className="space-y-6 px-2">
                    <h2 className="font-black text-white text-[10px] uppercase tracking-[0.3em] px-2 opacity-50">ফসলের তালিকা</h2>
                    
                    {crops.map((crop, idx) => (
                        <div key={idx} className="bg-[#1A1A1A] rounded-[2.5rem] border border-white/5 p-8 relative overflow-hidden group hover:border-[#CCFF00]/30 transition-all">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-[#CCFF00] opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity" />
                            
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className={`w-2 h-2 rounded-full ${crop.color === '#CCFF00' ? 'bg-[#CCFF00]' : 'bg-[#F57C00]'} animate-pulse`} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{crop.location}</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-white">{crop.name}</h3>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-black text-[#CCFF00]">{crop.growth}</span>
                                        <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mt-1">বৃদ্ধি পর্যায়</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Health Indicators */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-[#0D0D0D] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                                            <span className="material-symbols-outlined text-[#CCFF00] text-xl">water_drop</span>
                                            <div>
                                                <span className="block text-[8px] font-black text-white/30 uppercase mb-0.5">আর্দ্রতা</span>
                                                <span className="text-white font-black text-sm">৭২%</span>
                                            </div>
                                        </div>
                                        <div className="bg-[#0D0D0D] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                                            <span className="material-symbols-outlined text-[#CCFF00] text-xl">thermostat</span>
                                            <div>
                                                <span className="block text-[8px] font-black text-white/30 uppercase mb-0.5">তাপমাত্রা</span>
                                                <span className="text-white font-black text-sm">২৮°সে</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="pt-2">
                                        <div className="h-2 w-full bg-[#0D0D0D] rounded-full overflow-hidden border border-white/5">
                                            <div 
                                                className="h-full bg-[#CCFF00] shadow-[0_0_15px_rgba(204,255,0,0.5)] transition-all duration-1000"
                                                style={{ width: crop.growth }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </KrishiLayout>
    );
};

export default MyCrops;
