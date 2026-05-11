import React from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const CropScan = () => {
    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ফসল পরীক্ষা" />
            
            <div className="flex flex-col h-[calc(100vh-160px)] lg:h-auto gap-6">
                {/* Background Camera Feed Simulation */}
                <div className="absolute inset-0 z-0 lg:relative lg:h-[500px] lg:rounded-[2.5rem] overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&q=80&w=1000" 
                        alt="Crop Camera Feed" 
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-transparent to-[#0D0D0D]" />
                    
                    {/* Viewfinder Overlay */}
                    <div className="absolute inset-10 border-[2px] border-transparent flex items-center justify-center">
                        <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#4CAF50] rounded-tl-2xl shadow-[0_0_15px_rgba(76,175,80,0.5)]" />
                        <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#4CAF50] rounded-tr-2xl shadow-[0_0_15px_rgba(76,175,80,0.5)]" />
                        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#4CAF50] rounded-bl-2xl shadow-[0_0_15px_rgba(76,175,80,0.5)]" />
                        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#4CAF50] rounded-br-2xl shadow-[0_0_15px_rgba(76,175,80,0.5)]" />
                        
                        {/* Scan Line */}
                        <div className="w-full h-[2px] bg-[#4CAF50] shadow-[0_0_20px_#4CAF50] opacity-50 animate-scan-slow" />
                    </div>
                </div>

                <div className="relative z-10 flex flex-col gap-6">
                    {/* Scanning Instructions */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#1A1A1A]/80 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex items-center justify-center gap-3">
                            <span className="material-symbols-outlined text-[#4CAF50] text-xl">lightbulb</span>
                            <span className="text-[10px] font-black uppercase tracking-wider text-white/80">সঠিক আলো ব্যবহার করুন</span>
                        </div>
                        <div className="bg-[#1A1A1A]/80 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex items-center justify-center gap-3">
                            <span className="material-symbols-outlined text-[#4CAF50] text-xl">center_focus_strong</span>
                            <span className="text-[10px] font-black uppercase tracking-wider text-white/80">পাতার উপর ফোকাস করুন</span>
                        </div>
                    </div>

                    {/* Diagnostic Results Card */}
                    <div className="bg-[#1A1A1A]/95 backdrop-blur-2xl rounded-2xl border border-white/10 p-5 flex items-center gap-4 shadow-2xl">
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/10">
                            <img 
                                src="https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=100" 
                                alt="Leaf Sample" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1 space-y-2">
                            <h3 className="text-[#4CAF50] font-black text-sm">রোগ শনাক্ত করা হয়েছে: ধান ব্লাইট</h3>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-[#4CAF50] w-[95%] shadow-[0_0_8px_rgba(76,175,80,0.5)]" />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[8px] text-white/40 uppercase font-black tracking-widest leading-none">AI বিশ্লেষণ সম্পন্ন</span>
                                <span className="text-[10px] text-[#4CAF50] font-black tracking-widest leading-none">৯৫% নিশ্চিত</span>
                            </div>
                        </div>
                    </div>

                    {/* Camera Controls */}
                    <div className="flex items-center justify-between px-4 pb-4">
                        <button className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors active:scale-90 group">
                            <span className="material-symbols-outlined text-white/60 group-hover:text-white">image</span>
                        </button>
                        
                        <div className="relative">
                            <div className="absolute inset-0 bg-[#4CAF50] rounded-full blur-2xl opacity-20 animate-pulse" />
                            <button className="relative w-20 h-20 rounded-full border-4 border-[#4CAF50] p-1 active:scale-95 transition-transform">
                                <div className="w-full h-full rounded-full bg-[#4CAF50] flex items-center justify-center shadow-[0_0_20px_rgba(76,175,80,0.4)]">
                                    <span className="material-symbols-outlined text-[#0D0D0D] text-4xl font-black">aperture</span>
                                </div>
                            </button>
                        </div>

                        <button className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors active:scale-90 group">
                            <span className="material-symbols-outlined text-white/60 group-hover:text-white">bolt</span>
                        </button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes scan-slow {
                    0%, 100% { transform: translateY(-100px); opacity: 0.2; }
                    50% { transform: translateY(100px); opacity: 0.8; }
                }
                .animate-scan-slow {
                    animation: scan-slow 3s infinite ease-in-out;
                }
            `}} />
        </KrishiLayout>
    );
};

export default CropScan;
