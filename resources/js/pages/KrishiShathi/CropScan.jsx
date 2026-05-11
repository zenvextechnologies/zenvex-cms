import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const CropScan = () => {
    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ফসল পরীক্ষা" />
            
            <div className="flex flex-col h-[calc(100vh-160px)] lg:h-auto gap-8 pb-12">
                {/* Background Camera Feed Simulation */}
                <div className="absolute inset-0 z-0 lg:relative lg:h-[600px] lg:rounded-[3rem] overflow-hidden shadow-2xl border border-white/5">
                    <img 
                        src="https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&q=80&w=1200" 
                        alt="Crop Camera Feed" 
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-transparent to-[#080808]" />
                    
                    {/* Viewfinder Overlay */}
                    <div className="absolute inset-12 lg:inset-20 border-[2px] border-transparent flex items-center justify-center">
                        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#CCFF00] rounded-tl-[2rem] shadow-[0_0_20px_rgba(204,255,0,0.5)]" />
                        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-[#CCFF00] rounded-tr-[2rem] shadow-[0_0_20px_rgba(204,255,0,0.5)]" />
                        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-[#CCFF00] rounded-bl-[2rem] shadow-[0_0_20px_rgba(204,255,0,0.5)]" />
                        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#CCFF00] rounded-br-[2rem] shadow-[0_0_20px_rgba(204,255,0,0.5)]" />
                        
                        {/* Scan Line */}
                        <div className="w-full h-[2px] bg-[#CCFF00] shadow-[0_0_25px_#CCFF00] opacity-60 animate-scan-slow" />
                    </div>

                    {/* Diagnostic Results Card (Floating) */}
                    <div className="absolute bottom-10 left-6 right-6 lg:left-12 lg:right-12 bg-[#0D0D0D]/90 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 p-8 flex items-center gap-6 shadow-2xl animate-in fade-in slide-in-from-bottom-8">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/10 shadow-lg">
                            <img 
                                src="https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=200" 
                                alt="Leaf Sample" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1 space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="text-[#CCFF00] font-black text-lg tracking-tight uppercase">ধান ব্লাইট শনাক্ত</h3>
                                <span className="bg-[#CCFF00]/10 text-[#CCFF00] text-[8px] px-2 py-1 rounded font-black tracking-widest border border-[#CCFF00]/20 uppercase">AI সক্রিয়</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                                <div className="h-full bg-[#CCFF00] w-[95%] shadow-[0_0_15px_rgba(204,255,0,0.8)] transition-all duration-1000" />
                            </div>
                            <div className="flex justify-between items-center pt-1">
                                <span className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em]">বিশ্লেষণ সম্পন্ন</span>
                                <span className="text-xs text-[#CCFF00] font-black tracking-widest uppercase">৯৫% নিশ্চিত</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex flex-col gap-8 max-w-2xl mx-auto w-full">
                    {/* Scanning Instructions */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#121212]/80 backdrop-blur-3xl rounded-3xl p-6 border border-white/5 flex items-center justify-center gap-4 hover:border-[#CCFF00]/10 transition-colors group">
                            <span className="material-symbols-outlined text-[#CCFF00] text-2xl group-hover:scale-110 transition-transform">lightbulb</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">সঠিক আলো</span>
                        </div>
                        <div className="bg-[#121212]/80 backdrop-blur-3xl rounded-3xl p-6 border border-white/5 flex items-center justify-center gap-4 hover:border-[#CCFF00]/10 transition-colors group">
                            <span className="material-symbols-outlined text-[#CCFF00] text-2xl group-hover:scale-110 transition-transform">center_focus_strong</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">পাতায় ফোকাস</span>
                        </div>
                    </div>

                    {/* Camera Controls */}
                    <div className="flex items-center justify-center gap-12 pb-8">
                        <button className="w-16 h-16 rounded-full bg-[#121212] border border-white/5 flex items-center justify-center hover:bg-[#181818] hover:border-[#CCFF00]/20 transition-all active:scale-90 group">
                            <span className="material-symbols-outlined text-white/40 group-hover:text-[#CCFF00] text-2xl">image</span>
                        </button>
                        
                        <div className="relative">
                            <div className="absolute inset-0 bg-[#CCFF00] rounded-full blur-[40px] opacity-20 animate-pulse" />
                            <button className="relative w-24 h-24 rounded-full border-[6px] border-[#CCFF00]/20 p-2 active:scale-95 transition-transform">
                                <div className="w-full h-full rounded-full bg-[#CCFF00] flex items-center justify-center shadow-[0_0_30px_rgba(204,255,0,0.5)]">
                                    <span className="material-symbols-outlined text-black text-5xl font-black">grid_view</span>
                                </div>
                            </button>
                        </div>

                        <button className="w-16 h-16 rounded-full bg-[#121212] border border-white/5 flex items-center justify-center hover:bg-[#181818] hover:border-[#CCFF00]/20 transition-all active:scale-90 group">
                            <span className="material-symbols-outlined text-white/40 group-hover:text-[#CCFF00] text-2xl">bolt</span>
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes scan-slow {
                    0%, 100% { transform: translateY(-150px); opacity: 0.2; }
                    50% { transform: translateY(150px); opacity: 0.8; }
                }
                .animate-scan-slow {
                    animation: scan-slow 4s infinite ease-in-out;
                }
            `}} />
        </KrishiLayout>
    );
};

export default CropScan;
