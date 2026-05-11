import React from 'react';
import { router, usePage } from '@inertiajs/react';
import useIsDesktop from '../../hooks/useIsDesktop';

const Sidebar = () => {
    const { url } = usePage();

    const navItems = [
        { path: '/krishishathi/home', icon: 'home', label: 'হোম' },
        { path: '/krishishathi/crop-scan', icon: 'center_focus_strong', label: 'স্ক্যান' },
        { path: '/krishishathi/market-prices', icon: 'trending_up', label: 'বাজার দর' },
        { path: '/krishishathi/voice-qa', icon: 'mic', label: 'ভয়েস প্রশ্ন' },
        { path: '/krishishathi/my-crops', icon: 'potted_plant', label: 'আমার ফসল' },
        { path: '/krishishathi/profile', icon: 'person', label: 'প্রোফাইল' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-72 bg-[#0D0D0D] border-r border-white/10 flex flex-col py-8 px-6 z-50">
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="grid grid-cols-2 gap-0.5 shrink-0">
                    <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                    <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                    <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                    <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                </div>
                <span className="text-xl font-black tracking-tighter text-[#4CAF50] uppercase">
                    KrishiShathi
                </span>
            </div>

            <nav className="flex-1 space-y-3">
                {navItems.map((item) => {
                    const isActive = url === item.path;
                    return (
                        <button 
                            key={item.path}
                            onClick={() => router.visit(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${
                                isActive 
                                ? 'bg-[#4CAF50] text-black shadow-[0_10px_25px_-5px_rgba(76,175,80,0.4)]' 
                                : 'text-white/40 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                            <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-icon font-bold' : ''}`}>
                                {item.icon}
                            </span>
                            <span className="font-black text-[10px] uppercase tracking-[0.2em]">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto bg-[#1A1A1A] rounded-[2rem] p-6 border border-white/5 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#4CAF50] opacity-5 rounded-full blur-2xl" />
                <div className="relative z-10 flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-[#4CAF50] text-lg">smart_toy</span>
                    </div>
                    <span className="font-bold text-xs text-white uppercase tracking-wider">এআই সহায়তা</span>
                </div>
                <p className="text-[9px] text-white/30 font-bold leading-relaxed uppercase tracking-widest">
                    আপনার ফসলের যেকোনো সমস্যায় পরামর্শ নিন
                </p>
            </div>
        </aside>
    );
};

const TopAppBar = () => (
    <header className="fixed top-0 w-full z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/10 h-16 flex items-center justify-between px-6 lg:hidden">
        <div className="flex items-center gap-3">
            <div className="grid grid-cols-2 gap-0.5">
                <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
                <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-sm shadow-[0_0_8px_rgba(76,175,80,0.4)]" />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-[#4CAF50] uppercase">KrishiShathi</h1>
        </div>
        <div className="w-10 h-10 rounded-full border-2 border-[#4CAF50] overflow-hidden p-0.5">
            <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" 
                alt="Farmer Profile" 
                className="w-full h-full object-cover rounded-full"
            />
        </div>
    </header>
);

const BottomNav = () => {
    const { url } = usePage();
    const navItems = [
        { path: '/krishishathi/home', icon: 'home', label: 'হোম' },
        { path: '/krishishathi/crop-scan', icon: 'center_focus_strong', label: 'স্ক্যান' },
        { path: '/krishishathi/market-prices', icon: 'trending_up', label: 'বাজার দর' },
        { path: '/krishishathi/profile', icon: 'person', label: 'প্রোফাইল' },
    ];

    return (
        <nav className="fixed bottom-0 w-full bg-[#1A1A1A]/95 backdrop-blur-2xl border-t border-white/10 h-20 flex justify-around items-center px-4 pb-safe z-50 lg:hidden">
            {navItems.map((item) => {
                const isActive = url === item.path;
                return (
                    <button 
                        key={item.path}
                        onClick={() => router.visit(item.path)}
                        className={`flex flex-col items-center gap-1.5 transition-all ${isActive ? 'text-[#4CAF50]' : 'text-white/30 hover:text-white/60'}`}
                    >
                        <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-1' : ''}`}>
                            {item.icon}
                        </span>
                        <span className="text-[9px] font-black uppercase tracking-[0.1em]">{item.label}</span>
                        {isActive && <div className="w-1 h-1 rounded-full bg-[#4CAF50] shadow-[0_0_8px_rgba(76,175,80,1)]" />}
                    </button>
                );
            })}
        </nav>
    );
};

const KrishiLayout = ({ children }) => {
    const isDesktop = useIsDesktop(1024);

    return (
        <div className="min-h-screen bg-[#0D0D0D] selection:bg-[#4CAF50] selection:text-black font-sans text-white">
            <style dangerouslySetInnerHTML={{ __html: `
                .fill-icon { font-variation-settings: 'FILL' 1; }
                .fill-1 { font-variation-settings: 'FILL' 1; }
            `}} />
            
            {isDesktop ? <Sidebar /> : <TopAppBar />}
            
            <main className={`relative transition-all duration-300 ${isDesktop ? 'ml-72 p-12' : 'pt-20 pb-32 px-4 max-w-lg mx-auto'}`}>
                <div className={`${isDesktop ? 'max-w-6xl mx-auto' : ''}`}>
                    {children}
                </div>
            </main>

            {!isDesktop && <BottomNav />}
        </div>
    );
};

export default KrishiLayout;

