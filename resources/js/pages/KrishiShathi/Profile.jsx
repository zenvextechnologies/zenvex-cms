import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head, router } from '@inertiajs/react';

const Profile = () => {
    const menuItems = [
        { icon: 'landscape', label: 'আমার জমি', path: '/krishishathi/my-crops', accent: true },
        { icon: 'history', label: 'সাম্প্রতিক কাজ', path: '#', accent: false },
        { icon: 'settings', label: 'সেটিংস', path: '#', accent: false },
        { icon: 'help_outline', label: 'সহায়তা', path: '#', accent: false },
    ];

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - প্রোফাইল" />

            <div className="max-w-4xl mx-auto w-full flex flex-col gap-12 pb-6">

                {/* Profile Hero Card */}
                <section className="rounded-2xl p-6 border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center gap-6" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                    {/* Decorative background glow */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[80px] pointer-events-none" style={{ background: 'rgba(195,244,0,0.05)' }} />

                    {/* Avatar */}
                    <div className="relative w-24 h-24 shrink-0">
                        <img
                            alt="রহিম উদ্দিন"
                            className="w-full h-full object-cover rounded-full border-2 shadow-[0_0_15px_rgba(195,244,0,0.15)]"
                            style={{ borderColor: '#c3f400' }}
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
                        />
                        {/* Online indicator */}
                        <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#080808] rounded-full flex items-center justify-center border border-white/10">
                            <div className="w-3 h-3 rounded-full shadow-[0_0_8px_rgba(195,244,0,0.8)]" style={{ background: '#c3f400' }} />
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 mb-1">
                            <h2 className="text-[32px] font-semibold text-white tracking-tight leading-10">রহিম উদ্দিন</h2>
                            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.1em] whitespace-nowrap w-max mx-auto md:mx-0" style={{ background: 'rgba(195,244,0,0.1)', color: '#c3f400', border: '1px solid rgba(195,244,0,0.2)' }}>
                                সক্রিয় খামারি
                            </span>
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-1 text-white/60 text-base">
                            <span className="material-symbols-outlined text-[18px]">location_on</span>
                            <span>বগুড়া, বাংলাদেশ</span>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 w-full md:w-auto mt-3 md:mt-0">
                        <div className="rounded-lg p-3 border border-white/5 text-center min-w-[100px]" style={{ background: 'rgba(8,8,8,0.5)' }}>
                            <span className="block text-sm font-medium mb-1" style={{ color: '#c3f400' }}>১২.৫</span>
                            <span className="block text-[10px] uppercase tracking-widest text-white/50 font-bold">একর জমি</span>
                        </div>
                        <div className="rounded-lg p-3 border border-white/5 text-center min-w-[100px]" style={{ background: 'rgba(8,8,8,0.5)' }}>
                            <span className="block text-sm font-medium text-white mb-1">৩</span>
                            <span className="block text-[10px] uppercase tracking-widest text-white/50 font-bold">সক্রিয় সেন্সর</span>
                        </div>
                    </div>
                </section>

                {/* Navigation Menu */}
                <nav className="flex flex-col gap-3">
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-white/50 mb-1 ml-1">ড্যাশবোর্ড নিয়ন্ত্রণ</h3>

                    {menuItems.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => router.visit(item.path)}
                            className="rounded-xl p-3 flex items-center justify-between group hover:bg-[#2a2a2a] transition-colors active:scale-[0.98] duration-150 border border-white/10"
                            style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-12 rounded-lg border border-white/5 flex items-center justify-center group-hover:border-[#c3f400]/30 transition-colors" style={{ background: '#080808' }}>
                                    <span className={`material-symbols-outlined text-2xl ${item.accent ? 'text-[#c3f400]' : 'text-white'}`}>{item.icon}</span>
                                </div>
                                <span className="text-lg text-white font-medium">{item.label}</span>
                            </div>
                            <span className={`material-symbols-outlined transition-colors ${item.accent ? 'text-white/50 group-hover:text-[#c3f400]' : 'text-white/50 group-hover:text-white'}`}>chevron_right</span>
                        </button>
                    ))}

                    {/* Logout */}
                    <div className="mt-6">
                        <button className="w-full rounded-xl p-3 flex items-center justify-center gap-3 group transition-colors active:scale-[0.98] duration-150 border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            <span className="material-symbols-outlined text-xl text-[#ffb4ab]">logout</span>
                            <span className="text-base font-medium text-[#ffb4ab]">লগ আউট</span>
                        </button>
                    </div>
                </nav>
            </div>
        </KrishiLayout>
    );
};

export default Profile;
