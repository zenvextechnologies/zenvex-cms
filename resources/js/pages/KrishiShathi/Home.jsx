import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head, router } from '@inertiajs/react';

const Home = () => {
    const quickActions = [
        { icon: 'trending_up', label: 'বাজার দর', path: '/krishishathi/market-prices' },
        { icon: 'calculate', label: 'সার গণনা', path: '/krishishathi/fertilizer-calculator' },
        { icon: 'agriculture', label: 'আমার ফসল', path: '/krishishathi/my-crops' },
        { icon: 'mic', label: 'ভয়েস প্রশ্ন', path: '/krishishathi/voice-qa' },
    ];

    const news = [
        {
            title: 'স্মার্ট সেচ ব্যবস্থার জন্য নতুন সরকারি ভর্তুকি',
            body: 'উত্তরাঞ্চলের কৃষকরা এখন স্বয়ংক্রিয় সেচ সেটআপের জন্য ৫০% পর্যন্ত ভর্তুকির জন্য আবেদন করতে পারবেন।',
            time: '২ ঘণ্টা আগে',
            img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
        },
        {
            title: 'আগামী সপ্তাহে ধানের দাম বাড়ার সম্ভাবনা',
            body: 'রপ্তানির উচ্চ চাহিদার কারণে বাজার বিশ্লেষকরা স্থানীয় বাজারে ৫% বৃদ্ধির পূর্বাভাস দিয়েছেন।',
            time: '৫ ঘণ্টা আগে',
            img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800',
        },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - হোম" />

            <div className="space-y-5 pb-6">
                {/* Weather Card */}
                <section className="rounded-[2rem] overflow-hidden" style={{ background: '#1a1c08' }}>
                    <div className="p-6">
                        <p className="text-xs font-bold text-[#CCFF00]/60 uppercase tracking-widest mb-3">বর্তমান অবস্থা • বগুড়া</p>
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-[#CCFF00] text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>wb_sunny</span>
                            <span className="text-5xl font-black text-white">৩২°C</span>
                        </div>
                    </div>
                    <div className="px-6 py-5 flex gap-4 items-start" style={{ background: '#141404' }}>
                        <div className="w-12 h-12 rounded-full bg-[#CCFF00] flex items-center justify-center shrink-0 mt-0.5">
                            <span className="material-symbols-outlined text-black text-xl font-black">campaign</span>
                        </div>
                        <div>
                            <h3 className="text-[#CCFF00] font-black text-base leading-snug">আউশ ধান কাটার উপযুক্ত সময়!</h3>
                            <p className="text-white/60 text-xs mt-1 leading-relaxed">আগামী ৪৮ ঘণ্টা আবহাওয়া পরিষ্কার থাকার সম্ভাবনা রয়েছে।</p>
                        </div>
                    </div>
                </section>

                {/* Scanner Button */}
                <button
                    onClick={() => router.visit('/krishishathi/crop-scan')}
                    className="w-full rounded-[2.5rem] p-10 border border-white/5 flex flex-col items-center text-center gap-5 hover:border-[#CCFF00]/20 active:scale-[0.98] transition-all group relative overflow-hidden"
                    style={{ background: '#111' }}
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(204,255,0,0.06)_0%,transparent_70%)]" />
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#CCFF00] rounded-full blur-3xl opacity-25 group-hover:opacity-40 transition-opacity" />
                        <div className="w-24 h-24 rounded-full bg-[#CCFF00] flex items-center justify-center relative z-10 shadow-[0_0_40px_rgba(204,255,0,0.4)] group-hover:scale-105 transition-transform">
                            <span className="material-symbols-outlined text-black" style={{ fontSize: '44px', fontVariationSettings: "'FILL' 0, 'wght' 700" }}>center_focus_strong</span>
                        </div>
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-[#CCFF00] font-black text-lg leading-tight">ফসলের রোগ স্ক্যান করুন</h2>
                        <p className="text-white/40 text-xs mt-2 leading-relaxed">এআই ব্যবহার করে অবিলম্বে পোকামাকড় এবং রোগ সনাক্ত করুন।</p>
                    </div>
                </button>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                    {quickActions.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => router.visit(item.path)}
                            className="rounded-[1.5rem] p-6 border border-white/5 flex flex-col items-center gap-3 hover:border-[#CCFF00]/20 active:scale-95 transition-all group"
                            style={{ background: '#111' }}
                        >
                            <span className="material-symbols-outlined text-[#CCFF00] text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
                            <span className="font-black text-[10px] uppercase tracking-widest text-white/60 group-hover:text-white transition-colors text-center">{item.label}</span>
                        </button>
                    ))}
                </div>

                {/* News Section */}
                <div className="pt-2 space-y-4">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[#CCFF00] text-lg">newspaper</span>
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">আজকের কৃষি খবর</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {news.map((item, idx) => (
                            <article key={idx} className="rounded-[2rem] overflow-hidden border border-white/5 group hover:border-[#CCFF00]/10 transition-all flex flex-col" style={{ background: '#111' }}>
                                <div className="relative h-44 shrink-0">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/30 to-transparent" />
                                </div>
                                <div className="p-5 space-y-2 flex-1">
                                    <h3 className="font-black text-white text-base leading-snug group-hover:text-[#CCFF00] transition-colors">{item.title}</h3>
                                    <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{item.body}</p>
                                    <div className="flex items-center gap-2 pt-1">
                                        <div className="w-1 h-1 rounded-full bg-[#CCFF00]" />
                                        <span className="text-[10px] text-white/25 font-bold uppercase tracking-widest">{item.time}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </KrishiLayout>
    );
};

export default Home;
