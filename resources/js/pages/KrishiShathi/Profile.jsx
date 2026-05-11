import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const Profile = () => {
    const stats = [
        { label: 'মোট ফসল', value: '১২' },
        { label: 'সফল স্ক্যান', value: '৪৫' },
        { label: 'সম্মাননা', value: '০৮' },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - প্রোফাইল" />
            
            <div className="space-y-12 pb-12 mt-6">
                {/* User Info Header */}
                <div className="flex flex-col items-center">
                    <div className="relative mb-6">
                        <div className="w-36 h-36 rounded-[3rem] bg-[#1A1A1A] p-1 border-2 border-[#4CAF50] shadow-[0_0_40px_rgba(76,175,80,0.2)] overflow-hidden">
                            <img 
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" 
                                className="w-full h-full object-cover rounded-[2.5rem]"
                                alt="Profile"
                            />
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-12 h-12 rounded-2xl bg-[#4CAF50] text-black flex items-center justify-center shadow-lg border-4 border-[#0D0D0D] active:scale-90 transition-transform">
                            <span className="material-symbols-outlined text-xl font-black">edit</span>
                        </button>
                    </div>

                    <h1 className="text-2xl font-black text-white mb-2">আব্দুল করিম</h1>
                    <div className="flex items-center gap-2 text-[#4CAF50] bg-[#4CAF50]/10 px-4 py-1.5 rounded-full border border-[#4CAF50]/20">
                        <span className="material-symbols-outlined text-sm font-bold">verified</span>
                        <span className="text-[10px] font-black uppercase tracking-widest">প্রিমিয়াম সদস্য</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 px-2">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-[#1A1A1A] p-6 rounded-[2rem] border border-white/5 flex flex-col items-center gap-2">
                            <span className="text-2xl font-black text-white">{stat.value}</span>
                            <span className="text-[8px] text-white/30 font-black uppercase tracking-[0.2em] text-center">{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Settings Section */}
                <div className="px-2 space-y-4">
                    <h2 className="font-black text-white text-[10px] uppercase tracking-[0.3em] px-2 mb-6 opacity-50">একাউন্ট সেটিংস</h2>
                    
                    {[
                        { label: 'ব্যক্তিগত তথ্য', icon: 'person', color: '#4CAF50' },
                        { label: 'খামারের অবস্থান', icon: 'location_on', color: '#F57C00' },
                        { label: 'পেমেন্ট মেথড', icon: 'payments', color: '#2979FF' },
                        { label: 'অ্যাপের ভাষা', icon: 'language', color: '#E91E63' },
                    ].map((item, idx) => (
                        <button key={idx} className="w-full bg-[#1A1A1A] p-6 rounded-[1.5rem] border border-white/5 flex items-center justify-between group active:bg-[#0D0D0D] transition-all">
                            <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-2xl bg-[#0D0D0D] border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                                    <span className="material-symbols-outlined text-xl" style={{ color: item.color }}>{item.icon}</span>
                                </div>
                                <span className="font-black text-white/80 text-sm tracking-tight">{item.label}</span>
                            </div>
                            <span className="material-symbols-outlined text-white/10 group-hover:text-[#4CAF50] transition-colors">chevron_right</span>
                        </button>
                    ))}
                </div>

                {/* Logout */}
                <div className="px-2">
                    <button className="w-full h-16 bg-red-600/10 border border-red-600/20 rounded-2xl flex items-center justify-center gap-3 text-red-500 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-600 hover:text-white transition-all shadow-xl">
                        <span className="material-symbols-outlined font-black">logout</span>
                        লগ আউট
                    </button>
                </div>
            </div>
        </KrishiLayout>
    );
};

export default Profile;
