import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head, router } from '@inertiajs/react';

const Profile = () => {
    const menuItems = [
        { icon: 'landscape', label: 'আমার জমি', path: '/krishishathi/my-crops' },
        { icon: 'history', label: 'সাম্প্রতিক কাজ', path: '#' },
        { icon: 'settings', label: 'সেটিংস', path: '#' },
        { icon: 'help_outline', label: 'সহায়তা', path: '#' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - প্রোফাইল" />

            <div className="space-y-8 pb-6">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none px-1">
                    <span className="text-[#CCFF00]">কৃষিসাথী</span>
                </h1>

                {/* Profile Card */}
                <div className="rounded-[2.5rem] border border-white/5 p-8 text-center space-y-4 relative overflow-hidden" style={{ background: '#111' }}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(204,255,0,0.05)_0%,transparent_60%)]" />
                    <div className="relative inline-block">
                        <div className="w-28 h-28 rounded-[2rem] overflow-hidden mx-auto border-2 border-[#CCFF00]/30 shadow-[0_0_25px_rgba(204,255,0,0.2)]">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute -bottom-1 -right-1 w-9 h-9 rounded-xl bg-[#CCFF00] text-black flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                            <span className="material-symbols-outlined text-base font-black">edit</span>
                        </button>
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-2xl font-black text-white">রহিম উদ্দিন</h2>
                        <div className="flex items-center justify-center gap-2 mt-2">
                            <span className="material-symbols-outlined text-[#CCFF00] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                            <span className="text-[10px] font-black text-[#CCFF00]/60 uppercase tracking-widest">সক্রিয় কৃষক</span>
                        </div>
                    </div>
                </div>

                {/* Dashboard Controls */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1 mb-4">
                        <div className="w-1 h-5 bg-[#CCFF00] rounded-full shadow-[0_0_8px_#CCFF00]" />
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">ড্যাশবোর্ড নিয়ন্ত্রণ</h2>
                    </div>
                    {menuItems.map((item, idx) => (
                        <button key={idx} onClick={() => router.visit(item.path)} className="w-full rounded-[2rem] border border-white/5 px-7 py-5 flex items-center gap-5 text-left hover:border-[#CCFF00]/20 transition-all group" style={{ background: '#111' }}>
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: '#1a1a1a' }}>
                                <span className="material-symbols-outlined text-[#CCFF00] text-xl">{item.icon}</span>
                            </div>
                            <span className="flex-1 font-black text-white/80 text-base group-hover:text-white transition-colors">{item.label}</span>
                            <span className="material-symbols-outlined text-white/15 group-hover:text-[#CCFF00] transition-colors">chevron_right</span>
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <button className="w-full rounded-[2rem] border border-red-600/20 px-7 py-5 flex items-center justify-center gap-3 text-red-500 font-black text-sm uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all active:scale-[0.98]" style={{ background: 'rgba(239,68,68,0.05)' }}>
                    <span className="material-symbols-outlined">logout</span>
                    লগ আউট
                </button>
            </div>
        </KrishiLayout>
    );
};

export default Profile;
