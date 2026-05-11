import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const MarketPrices = () => {
    const prices = [
        { name: 'সরু চাল', unit: 'কেজি', price: '৭৫', trend: 'up', change: '+২.৫%' },
        { name: 'আলু (ডায়মন্ড)', unit: 'কেজি', price: '৩৫', trend: 'down', change: '-১.২%' },
        { name: 'পিঁয়াজ (দেশি)', unit: 'কেজি', price: '৯০', trend: 'up', change: '+৫.০%' },
        { name: 'গম', unit: 'কেজি', price: '৪৮', trend: 'neutral', change: '০.০%' },
        { name: 'কাঁচা মরিচ', unit: 'কেজি', price: '১২০', trend: 'up', change: '+১০%' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - বাজার দর" />
            
            <div className="space-y-8">
                {/* Header Title */}
                <div className="px-2">
                    <h1 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">
                        সর্বশেষ <span className="text-[#4CAF50]">বাজার দর</span>
                    </h1>
                    <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">
                        আপনার নিকটস্থ বাজারের রিয়েল-টাইম আপডেট
                    </p>
                </div>

                {/* Search Bar */}
                <div className="relative group mx-2">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-white/30 group-focus-within:text-[#4CAF50] transition-colors">search</span>
                    </div>
                    <input 
                        type="text" 
                        placeholder="ফসলের নাম লিখে খুঁজুন..." 
                        className="w-full bg-[#1A1A1A] border border-white/10 focus:border-[#4CAF50] rounded-2xl py-5 pl-14 pr-6 text-white font-bold outline-none transition-all placeholder:text-white/20 shadow-xl"
                    />
                </div>

                {/* Categories */}
                <div className="flex gap-3 overflow-x-auto pb-4 px-2 scrollbar-hide">
                    {['সব', 'খাদ্যশস্য', 'শাকসবজি', 'মসলা', 'ফলমূল'].map((cat, i) => (
                        <button 
                            key={i}
                            className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap transition-all ${
                                i === 0 ? 'bg-[#4CAF50] text-black shadow-[0_5px_15px_rgba(76,175,80,0.3)]' : 'bg-[#1A1A1A] text-white/40 border border-white/5'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Price List */}
                <div className="space-y-4 px-2 pb-8">
                    {prices.map((item, idx) => (
                        <div key={idx} className="bg-[#1A1A1A] p-5 rounded-2xl border border-white/5 flex items-center justify-between group hover:border-[#4CAF50]/30 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#0D0D0D] border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-[#4CAF50]">inventory_2</span>
                                </div>
                                <div>
                                    <h3 className="font-black text-white text-sm mb-1">{item.name}</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[9px] text-white/30 font-black uppercase tracking-widest">১ {item.unit}</span>
                                        <div className={`flex items-center gap-0.5 text-[9px] font-black ${
                                            item.trend === 'up' ? 'text-[#4CAF50]' : item.trend === 'down' ? 'text-red-500' : 'text-white/30'
                                        }`}>
                                            <span className="material-symbols-outlined text-[10px]">
                                                {item.trend === 'up' ? 'trending_up' : item.trend === 'down' ? 'trending_down' : 'trending_flat'}
                                            </span>
                                            {item.change}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-2xl font-black text-white leading-none">৳{item.price}</span>
                                <span className="block text-[9px] text-white/30 font-black uppercase tracking-widest mt-1">বর্তমান দর</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Market Analysis Mini-Banner */}
                <div className="mx-2 bg-gradient-to-r from-[#1A1A1A] to-[#0D0D0D] p-6 rounded-[2rem] border border-white/5 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                        <span className="material-symbols-outlined text-7xl text-white">analytics</span>
                    </div>
                    <div className="relative z-10">
                        <h4 className="font-black text-white text-xs uppercase tracking-[0.2em] mb-2">বাজার বিশ্লেষণ</h4>
                        <p className="text-[11px] text-white/50 leading-relaxed max-w-[200px]">
                            গত সপ্তাহের তুলনায় সবজির দাম ৫% কমেছে। ফসল বিক্রির এখনই উপযুক্ত সময়।
                        </p>
                    </div>
                </div>
            </div>
        </KrishiLayout>
    );
};

export default MarketPrices;
