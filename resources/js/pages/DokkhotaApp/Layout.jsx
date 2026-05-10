import React from 'react';
import { router, usePage } from '@inertiajs/react';
import useIsDesktop from '../../hooks/useIsDesktop';

const Sidebar = () => {
    const { url } = usePage();
    const isDesktop = useIsDesktop(1024);

    const navItems = [
        { path: '/dokkhota-home', icon: 'home', label: 'হোম' },
        { path: '/quizzes', icon: 'school', label: 'কুইজ' },
        { path: '/tools', icon: 'handyman', label: 'সরঞ্জাম' },
        { path: '/user-profile', icon: 'person', label: 'প্রোফাইল' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-zinc-100 flex flex-col py-8 px-6 z-50">
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C6FF00] shadow-lg">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqKAuFP6ppaa6eUrO1iZIunb00A9mYW5nJiATwZhyfG9uqefyzup7hs2jB5-4q3A_OpzenKAZkOGbmdodHJJvwHyIyDVe5Ef6D8CDTrJJvUnQn_GlG_IV5lSMaOqyQMLmTpv4qbNAclrXeecxBE6TFf4RfQI5z_OzAwvxyITw_AOtQL5cOB9iJsvXD6_C9l1LKgv02-BJxYcVWzNIyS5ZM2Qycxhz9AxvSOXHsk_s9HCK3-h5bbkaq_33CQLC_fLA-cIaJ0-9Y" 
                        className="w-full h-full object-cover"
                        alt="Profile"
                    />
                </div>
                <span className="text-2xl font-black italic tracking-tighter text-zinc-900 font-heading uppercase">
                    DOKHOTA
                </span>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = url === item.path || (item.path === '/dokkhota-home' && url === '/');
                    return (
                        <button 
                            key={item.path}
                            onClick={() => router.visit(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${
                                isActive 
                                ? 'bg-[#C6FF00] text-black shadow-[0_10px_20px_-5px_rgba(198,255,0,0.4)]' 
                                : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
                            }`}
                        >
                            <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-icon' : ''}`}>
                                {item.icon}
                            </span>
                            <span className="font-black text-sm uppercase tracking-widest">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto bg-zinc-50 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#C6FF00] opacity-10 rounded-full blur-2xl" />
                <div className="relative z-10 flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-[#C6FF00]">local_fire_department</span>
                    <span className="font-black text-xl text-zinc-900">3 দিন</span>
                </div>
                <p className="text-xs text-zinc-500 font-medium leading-relaxed">
                    আপনার দক্ষতা বাড়াতে প্রতিদিন শিখুন!
                </p>
            </div>
        </aside>
    );
};

const TopAppBar = () => (
    <header 
        className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-6 h-20 bg-white/80 backdrop-blur-3xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-zinc-100 lg:hidden"
    >
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-primary-container shadow-lg">
                <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqKAuFP6ppaa6eUrO1iZIunb00A9mYW5nJiATwZhyfG9uqefyzup7hs2jB5-4q3A_OpzenKAZkOGbmdodHJJvwHyIyDVe5Ef6D8CDTrJJvUnQn_GlG_IV5lSMaOqyQMLmTpv4qbNAclrXeecxBE6TFf4RfQI5z_OzAwvxyITw_AOtQL5cOB9iJsvXD6_C9l1LKgv02-BJxYcVWzNIyS5ZM2Qycxhz9AxvSOXHsk_s9HCK3-h5bbkaq_33CQLC_fLA-cIaJ0-9Y" 
                    className="w-full h-full object-cover"
                    alt="Profile"
                />
            </div>
            <span className="text-2xl font-black italic tracking-tighter text-zinc-900 font-heading uppercase">
                DOKHOTA
            </span>
        </div>
        
        <button 
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-zinc-100 text-[#C6FF00] hover:opacity-80 transition-opacity"
        >
            <span className="material-symbols-outlined">local_fire_department</span>
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
                3
            </span>
        </button>
    </header>
);

const BottomNav = () => {
    const { url } = usePage();
    const navItems = [
        { path: '/dokkhota-home', icon: 'home', label: 'হোম' },
        { path: '/quizzes', icon: 'school', label: 'কুইজ' },
        { path: '/tools', icon: 'handyman', label: 'সরঞ্জাম' },
        { path: '/user-profile', icon: 'person', label: 'প্রোফাইল' },
    ];

    return (
        <nav 
            className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center pt-4 pb-8 px-4 bg-white/90 backdrop-blur-3xl rounded-t-[3rem] shadow-[0_-10px_40px_rgba(198,255,0,0.08)] border-t border-zinc-100 lg:hidden"
        >
            {navItems.map((item) => {
                const isActive = url === item.path || (item.path === '/dokkhota-home' && url === '/');
                
                if (isActive) {
                    return (
                        <button 
                            key={item.path}
                            onClick={() => router.visit(item.path)}
                            className="flex flex-col items-center justify-center bg-[#C6FF00] text-black rounded-full px-5 py-2 scale-110 shadow-[0_0_20px_#C6FF00] transition-all"
                        >
                            <span className="material-symbols-outlined fill-icon text-2xl">{item.icon}</span>
                            <span className="font-black text-[10px] uppercase tracking-widest mt-1">
                                {item.label}
                            </span>
                        </button>
                    )
                }

                return (
                    <button 
                        key={item.path}
                        onClick={() => router.visit(item.path)}
                        className="flex flex-col items-center justify-center text-zinc-400 hover:text-[#C6FF00] transition-colors"
                    >
                        <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                        <span className="font-black text-[10px] uppercase tracking-widest mt-1">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
};

const Layout = ({ children, topBar }) => {
    const isDesktop = useIsDesktop(1024);

    return (
        <div className="min-h-screen bg-zinc-50/30 selection:bg-[#C6FF00] selection:text-black font-sans">
            <div className="bg-wavy fixed inset-0 opacity-40 pointer-events-none" />
            
            {isDesktop ? <Sidebar /> : (topBar !== undefined ? topBar : <TopAppBar />)}
            
            <main className={`transition-all duration-300 ${isDesktop ? 'ml-72 p-12' : 'pt-24 pb-32 px-4 max-w-lg mx-auto'}`}>
                <div className={`${isDesktop ? 'max-w-6xl mx-auto' : ''}`}>
                    {children}
                </div>
            </main>

            {!isDesktop && <BottomNav />}
        </div>
    );
};

export default Layout;
