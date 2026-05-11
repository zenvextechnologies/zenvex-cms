import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head, router } from '@inertiajs/react';

const Home = () => {
    const quickActions = [
        { icon: 'trending_up', label: 'বাজার দর', path: '/krishishathi/market-prices' },
        { icon: 'calculate', label: 'সার গণনা', path: '/krishishathi/fertilizer-calculator' },
        { icon: 'potted_plant', label: 'আমার ফসল', path: '/krishishathi/my-crops' },
        { icon: 'mic', label: 'ভয়েস প্রশ্ন ও উত্তর', path: '/krishishathi/voice-qa' }
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - হোম" />
            
            <div className="space-y-6">
                {/* Weather & Alert Banner */}
                <section className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5 shadow-xl">
                    <div className="p-5 flex justify-between items-start">
                        <div className="space-y-1">
                            <p className="text-[11px] font-bold text-white/40 uppercase tracking-wider">বর্তমান অবস্থা • বগুড়া</p>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-4xl text-[#4CAF50]">wb_sunny</span>
                                <span className="text-3xl font-black">৩২°C</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-5 bg-[#4CAF50]/10 flex gap-4 items-center">
                        <div className="w-12 h-12 rounded-full bg-[#4CAF50] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(76,175,80,0.3)]">
                            <span className="material-symbols-outlined text-white">campaign</span>
                        </div>
                        <div className="space-y-0.5">
                            <h3 className="text-[#4CAF50] font-black text-lg leading-tight">আউশ ধান কাটার উপযুক্ত সময়!</h3>
                            <p className="text-sm text-white/70 font-medium">আগামী ৪৮ ঘণ্টা আবহাওয়া পরিষ্কার থাকার সম্ভাবনা রয়েছে।</p>
                        </div>
                    </div>
                </section>

                {/* Hero Scanner Button */}
                <button 
                    onClick={() => router.visit('/krishishathi/crop-scan')}
                    className="w-full bg-[#1A1A1A] rounded-[32px] p-10 border border-white/10 flex flex-col items-center text-center space-y-5 hover:bg-[#222] active:scale-95 transition-all group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#4CAF50]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-24 h-24 rounded-full bg-[#4CAF50] flex items-center justify-center shadow-[0_0_40px_rgba(76,175,80,0.4)] relative z-10">
                        <span className="material-symbols-outlined text-5xl text-white">center_focus_strong</span>
                    </div>
                    <div className="space-y-2 relative z-10">
                        <h2 className="text-[#4CAF50] font-black text-2xl uppercase tracking-tight">ফসলের রোগ স্ক্যান করুন</h2>
                        <p className="text-sm text-white/50 font-medium max-w-[240px] mx-auto leading-relaxed">এআই ব্যবহার করে অবিলম্বে পোকামাকড় এবং রোগ শনাক্ত করুন।</p>
                    </div>
                </button>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {quickActions.map((item, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => router.visit(item.path)}
                            className="bg-[#1A1A1A] p-6 rounded-2xl border border-white/5 flex flex-col items-center gap-3 hover:bg-[#222] active:scale-95 transition-all"
                        >
                            <span className="material-symbols-outlined text-[#4CAF50] text-3xl">{item.icon}</span>
                            <span className="font-black text-[10px] uppercase tracking-wide text-center">{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* Agriculture News Feed */}
                <section className="space-y-4 pb-4">
                    <div className="flex items-center gap-2 px-1">
                        <span className="material-symbols-outlined text-[#4CAF50] text-xl">newspaper</span>
                        <h2 className="font-black uppercase tracking-widest text-[10px] text-white/60">আজকের কৃষি খবর</h2>
                    </div>
                    
                    <article className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5 group active:scale-[0.98] transition-transform">
                        <div className="relative h-52">
                            <img 
                                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600" 
                                alt="Agriculture Technology" 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <span className="absolute top-4 left-4 bg-[#4CAF50] text-white text-[10px] font-black px-2 py-1 rounded shadow-lg uppercase">প্রযুক্তি</span>
                        </div>
                        <div className="p-5 space-y-2">
                            <h3 className="font-black text-xl leading-tight text-white group-hover:text-[#4CAF50] transition-colors">স্মার্ট সেচ ব্যবস্থার জন্য নতুন সরকারি ভর্তুকি</h3>
                            <p className="text-sm text-white/50 font-medium leading-relaxed line-clamp-2">উত্তরাঞ্চলের কৃষকরা এখন স্বয়ংক্রিয় সেচ সেটআপের জন্য ৫০% পর্যন্ত ভর্তুকির জন্য...</p>
                            <div className="flex items-center gap-2 pt-1">
                                <span className="w-1 h-1 rounded-full bg-[#4CAF50]" />
                                <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">২ ঘণ্টা আগে</p>
                            </div>
                        </div>
                    </article>
                </section>
            </div>
        </KrishiLayout>
    );
};

export default Home;
