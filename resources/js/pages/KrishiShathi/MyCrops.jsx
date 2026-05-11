import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const MyCrops = () => {
    const crops = [
        {
            name: 'ধানের জমি',
            img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
            status: 'সুস্থ',
            statusIcon: 'check_circle',
            statusType: 'ok',
            progress: 60,
            planted: '১৫ মার্চ, ২০২৪',
            harvest: 'জুলাই ২০২৪',
        },
        {
            name: 'ভুট্টা ক্ষেত',
            img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800',
            status: 'সতর্কতা',
            statusIcon: 'warning',
            statusType: 'warn',
            progress: 30,
            planted: '০১ এপ্রিল, ২০২৪',
            harvest: 'আগস্ট ২০২৪',
        },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - আমার ফসল" />

            <div className="space-y-6 pb-6">
                {/* Dashboard Summary Bento */}
                <section className="rounded-xl p-4 md:p-6 grid grid-cols-2 gap-4 border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                    <div className="flex flex-col space-y-2">
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">মোট জমি</span>
                        <div className="flex items-center space-x-2">
                            <span className="material-symbols-outlined text-[#abd600]" style={{ fontVariationSettings: "'FILL' 1" }}>landscape</span>
                            <span className="text-2xl font-semibold text-[#abd600]" style={{ textShadow: '0 0 10px rgba(204,255,0,0.5)' }}>৫.২ একর</span>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-2 border-l border-white/10 pl-4">
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">সক্রিয় ফসল</span>
                        <div className="flex items-center space-x-2">
                            <span className="material-symbols-outlined text-[#abd600]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                            <span className="text-2xl font-semibold text-[#abd600]" style={{ textShadow: '0 0 10px rgba(204,255,0,0.5)' }}>২ টি</span>
                        </div>
                    </div>
                </section>

                {/* Crop Cards Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {crops.map((crop, idx) => (
                        <article key={idx} className="rounded-xl overflow-hidden flex flex-col border border-white/10 hover:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-shadow duration-300" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            {/* Image */}
                            <div className="h-40 w-full relative">
                                <img className="w-full h-full object-cover opacity-80" src={crop.img} alt={crop.name} />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent" />
                                {/* Status Badge */}
                                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full backdrop-blur-md flex items-center space-x-1 text-xs font-bold uppercase tracking-[0.1em] ${
                                    crop.statusType === 'ok'
                                        ? 'bg-[#abd600]/20 text-[#abd600] border border-[#abd600]'
                                        : 'bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]'
                                }`}>
                                    <span className="material-symbols-outlined text-[14px]">{crop.statusIcon}</span>
                                    <span>{crop.status}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 flex flex-col space-y-4">
                                <h2 className="text-2xl font-semibold text-white">{crop.name}</h2>

                                {/* Progress Section */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-white/60">বৃদ্ধির অগ্রগতি</span>
                                        <span className="text-[#abd600]">{crop.progress}%</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full overflow-hidden" style={{ background: '#353534' }}>
                                        <div className="h-full rounded-full" style={{ width: `${crop.progress}%`, background: '#abd600', boxShadow: '0 0 10px rgba(204,255,0,0.8)' }} />
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <div>
                                        <span className="block text-xs font-bold uppercase tracking-[0.1em] text-white/50 mb-1">রোপণ তারিখ</span>
                                        <span className="text-sm font-medium text-white">{crop.planted}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs font-bold uppercase tracking-[0.1em] text-white/50 mb-1">সম্ভাব্য ফসল</span>
                                        <span className="text-sm font-medium text-white">{crop.harvest}</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>

                {/* Add New Crop Button */}
                <button className="w-full py-4 border border-dashed rounded-xl flex items-center justify-center space-x-2 group transition-colors" style={{ borderColor: 'rgba(171,214,0,0.5)', background: 'rgba(171,214,0,0.05)' }}>
                    <span className="material-symbols-outlined text-[#abd600] group-hover:scale-110 transition-transform">add_circle</span>
                    <span className="text-base font-medium text-[#abd600]">নতুন ফসল যোগ করুন</span>
                </button>
            </div>
        </KrishiLayout>
    );
};

export default MyCrops;
