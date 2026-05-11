import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const MarketPrices = () => {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('সব');
    const [selectedItem, setSelectedItem] = useState(0);

    const categories = ['সব', 'খাদ্যশস্য', 'সবজি', 'মসলা', 'মাছ'];

    const items = [
        { name: 'ধান', category: 'খাদ্যশস্য', time: '২ মিনিট আগে', price: 30, unit: 'কেজি', icon: 'grass', up: true, change: '+২.৫%', history: [25, 27, 26, 28, 29, 30, 30] },
        { name: 'পেঁয়াজ', category: 'সবজি', time: '৫ মিনিট আগে', price: 120, unit: 'কেজি', icon: 'eco', up: true, change: '+৫.০%', history: [95, 100, 105, 108, 110, 118, 120] },
        { name: 'আলু', category: 'সবজি', time: '১০ মিনিট আগে', price: 45, unit: 'কেজি', icon: 'potted_plant', up: false, change: '-১.২%', history: [50, 48, 47, 46, 46, 45, 45] },
        { name: 'টমেটো', category: 'সবজি', time: '১৫ মিনিট আগে', price: 40, unit: 'কেজি', icon: 'nutrition', up: true, change: '+৩.০%', history: [32, 34, 35, 37, 38, 39, 40] },
        { name: 'মাছ', category: 'মাছ', time: '২০ মিনিট আগে', price: 350, unit: 'কেজি', icon: 'set_meal', up: false, change: '-০.৮%', history: [360, 358, 355, 353, 352, 351, 350] },
        { name: 'গম', category: 'খাদ্যশস্য', time: '২৫ মিনিট আগে', price: 48, unit: 'কেজি', icon: 'grain', up: true, change: '+১.০%', history: [44, 45, 45, 46, 47, 47, 48] },
        { name: 'কাঁচা মরিচ', category: 'মসলা', time: '৩০ মিনিট আগে', price: 120, unit: 'কেজি', icon: 'local_fire_department', up: true, change: '+১০%', history: [80, 90, 95, 100, 108, 115, 120] },
    ];

    const filtered = items.filter(item => {
        const matchCat = activeCategory === 'সব' || item.category === activeCategory;
        const matchSearch = item.name.includes(search);
        return matchCat && matchSearch;
    });

    const sel = filtered[selectedItem] || filtered[0] || items[0];

    // Mini SVG sparkline
    const Sparkline = ({ data, up }) => {
        const min = Math.min(...data);
        const max = Math.max(...data);
        const h = 48;
        const w = 120;
        const pts = data.map((v, i) => {
            const x = (i / (data.length - 1)) * w;
            const y = h - ((v - min) / (max - min || 1)) * h;
            return `${x},${y}`;
        }).join(' ');
        const color = up ? '#CCFF00' : '#ef4444';
        return (
            <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
                <defs>
                    <linearGradient id={`grad-${up}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <polyline fill="none" stroke={color} strokeWidth="2" points={pts} strokeLinecap="round" strokeLinejoin="round" />
                <polyline fill={`url(#grad-${up})`} stroke="none" points={`0,${h} ${pts} ${w},${h}`} />
            </svg>
        );
    };

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - বাজার দর" />

            <div className="space-y-6 pb-6">
                {/* Title */}
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-none px-1">
                    বাজার <span className="text-[#CCFF00]">দর</span>
                </h1>

                {/* Search */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-white/20 group-focus-within:text-[#CCFF00] transition-colors">search</span>
                    </div>
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="ফসলের নাম লিখুন..."
                        className="w-full rounded-2xl py-4 pl-14 pr-6 text-white font-bold outline-none border border-white/5 focus:border-[#CCFF00]/30 transition-all placeholder:text-white/15"
                        style={{ background: '#111' }}
                    />
                </div>

                {/* Category Chips */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => { setActiveCategory(cat); setSelectedItem(0); }}
                            className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap transition-all flex-shrink-0 ${
                                activeCategory === cat
                                    ? 'bg-[#CCFF00] text-black shadow-[0_5px_15px_rgba(204,255,0,0.3)]'
                                    : 'border border-white/5 text-white/30 hover:border-white/10'
                            }`}
                            style={{ background: activeCategory === cat ? '#CCFF00' : '#111' }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Selected Item Graph Card */}
                {sel && (
                    <div className="rounded-[2rem] border border-white/5 p-6 space-y-4" style={{ background: '#111' }}>
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">নির্বাচিত পণ্য</p>
                                <h3 className="text-2xl font-black text-white">{sel.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-3xl font-black text-[#CCFF00]">৳{sel.price}</span>
                                    <span className="text-xs text-white/30 font-bold">/{sel.unit}</span>
                                </div>
                            </div>
                            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${sel.up ? 'bg-[#CCFF00]/10 text-[#CCFF00]' : 'bg-red-500/10 text-red-400'}`}>
                                <span className="material-symbols-outlined text-sm">{sel.up ? 'trending_up' : 'trending_down'}</span>
                                {sel.change}
                            </div>
                        </div>

                        {/* Sparkline Graph */}
                        <div className="w-full h-16 relative">
                            <svg width="100%" height="64" viewBox="0 0 120 48" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={sel.up ? '#CCFF00' : '#ef4444'} stopOpacity="0.25" />
                                        <stop offset="100%" stopColor={sel.up ? '#CCFF00' : '#ef4444'} stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                {(() => {
                                    const min = Math.min(...sel.history);
                                    const max = Math.max(...sel.history);
                                    const pts = sel.history.map((v, i) => {
                                        const x = (i / (sel.history.length - 1)) * 120;
                                        const y = 48 - ((v - min) / (max - min || 1)) * 44 - 2;
                                        return `${x},${y}`;
                                    }).join(' ');
                                    const color = sel.up ? '#CCFF00' : '#ef4444';
                                    return (
                                        <>
                                            <polyline fill="none" stroke={color} strokeWidth="2.5" points={pts} strokeLinecap="round" strokeLinejoin="round" />
                                            <polygon fill="url(#fillGrad)" points={`0,48 ${pts} 120,48`} />
                                        </>
                                    );
                                })()}
                            </svg>
                            {/* Week labels */}
                            <div className="flex justify-between mt-1">
                                {['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'আজ'].map(d => (
                                    <span key={d} className="text-[8px] text-white/20 font-bold">{d}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Price List */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                        <div className="w-1 h-5 bg-[#CCFF00] rounded-full shadow-[0_0_8px_#CCFF00]" />
                        <h2 className="font-black text-white/50 text-[10px] uppercase tracking-[0.25em]">সব পণ্যের দর</h2>
                    </div>

                    {filtered.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => setSelectedItem(idx)}
                            className={`rounded-[2rem] border p-5 flex items-center justify-between cursor-pointer transition-all group ${
                                selectedItem === idx ? 'border-[#CCFF00]/30' : 'border-white/5 hover:border-white/10'
                            }`}
                            style={{ background: selectedItem === idx ? 'rgba(204,255,0,0.05)' : '#111' }}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: '#1a1a1a' }}>
                                    <span className="material-symbols-outlined text-[#CCFF00] text-2xl">{item.icon}</span>
                                </div>
                                <div>
                                    <h3 className="font-black text-white text-base leading-none mb-1.5">{item.name}</h3>
                                    <div className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-[#CCFF00]/50" />
                                        <span className="text-[9px] text-white/25 font-bold uppercase tracking-widest">{item.time}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Sparkline data={item.history} up={item.up} />
                                <div className="text-right min-w-[70px]">
                                    <div className="text-xl font-black text-white leading-none">৳{item.price}</div>
                                    <div className={`flex items-center justify-end gap-0.5 mt-1.5 ${item.up ? 'text-[#CCFF00]' : 'text-red-400'}`}>
                                        <span className="material-symbols-outlined text-sm">{item.up ? 'trending_up' : 'trending_down'}</span>
                                        <span className="text-[9px] font-black">{item.change}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filtered.length === 0 && (
                        <div className="rounded-[2rem] border border-white/5 p-10 flex flex-col items-center gap-3 text-center" style={{ background: '#111' }}>
                            <span className="material-symbols-outlined text-4xl text-white/10">search_off</span>
                            <p className="text-white/20 font-black text-xs uppercase tracking-widest">কোনো ফলাফল পাওয়া যায়নি</p>
                        </div>
                    )}
                </div>
            </div>
        </KrishiLayout>
    );
};

export default MarketPrices;
