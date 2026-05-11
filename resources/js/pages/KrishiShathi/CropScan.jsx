import React, { useState } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const CropScan = () => {
    const [scanned, setScanned] = useState(true);

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ফসল পরীক্ষা" />

            {/* Full-Height Camera Interface */}
            <div className="relative flex flex-col -mx-6 -mt-4" style={{ minHeight: 'calc(100vh - 140px)' }}>

                {/* Viewfinder Area */}
                <div className="relative flex-1 overflow-hidden flex flex-col items-center justify-center p-6" style={{ background: '#0e0e0e' }}>

                    {/* Simulated Camera Feed Background */}
                    <div className="absolute inset-0 opacity-40" style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&q=80&w=1200')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }} />

                    {/* Guidance Card (Top) */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-xl p-3 flex items-center justify-around z-20 border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                        <div className="flex flex-col items-center gap-1">
                            <span className="material-symbols-outlined text-sm" style={{ color: '#c3f400' }}>lightbulb</span>
                            <span className="text-[10px] font-medium text-white/50">সঠিক আলো ব্যবহার করুন</span>
                        </div>
                        <div className="w-px h-8 bg-white/10" />
                        <div className="flex flex-col items-center gap-1">
                            <span className="material-symbols-outlined text-sm" style={{ color: '#c3f400' }}>center_focus_strong</span>
                            <span className="text-[10px] font-medium text-white/50">পাতার উপর ফোকাস করুন</span>
                        </div>
                    </div>

                    {/* Scanning Frame */}
                    <div className="relative w-full max-w-[320px] aspect-square rounded-xl overflow-hidden z-10" style={{ border: '2px solid rgba(195,244,0,0.3)', boxShadow: '0 0 15px rgba(195,244,0,0.4), inset 0 0 10px rgba(195,244,0,0.2)' }}>
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 rounded-tl-xl" style={{ borderColor: '#c3f400' }} />
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 rounded-tr-xl" style={{ borderColor: '#c3f400' }} />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 rounded-bl-xl" style={{ borderColor: '#c3f400' }} />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 rounded-br-xl" style={{ borderColor: '#c3f400' }} />

                        {/* Moving Scan Line */}
                        <div className="absolute top-0 left-0 w-full h-1 scan-line z-20" />

                        {/* Center Target Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="material-symbols-outlined text-4xl" style={{ color: 'rgba(195,244,0,0.5)' }}>center_focus_weak</span>
                        </div>
                    </div>

                    {/* Result Preview (Slide-up Card) */}
                    {scanned && (
                        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-xl p-3 z-30 flex items-center gap-3 border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10" style={{ background: '#201f1f' }}>
                                <img alt="Diseased leaf" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=200" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-medium mb-1" style={{ color: '#c3f400' }}>রোগ শনাক্ত করা হয়েছে: ধান ব্লাইট</h3>
                                <div className="flex items-center gap-1">
                                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: '#353534' }}>
                                        <div className="h-full w-[95%]" style={{ background: '#c3f400' }} />
                                    </div>
                                    <span className="text-xs font-medium text-white/50">৯৫% নিশ্চিত</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Area (Bottom Bar) */}
                <div className="h-32 w-full flex items-center justify-between px-6 relative z-20 border-t border-white/5" style={{ background: '#0e0e0e' }}>
                    {/* Gallery Button */}
                    <button className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-colors border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                        <span className="material-symbols-outlined">photo_library</span>
                    </button>

                    {/* Capture Button */}
                    <button
                        onClick={() => setScanned(!scanned)}
                        className="w-20 h-20 rounded-full flex items-center justify-center transition-shadow border-4 active:scale-95"
                        style={{
                            background: '#c3f400',
                            color: '#161e00',
                            boxShadow: '0 0 20px rgba(195,244,0,0.3)',
                            borderColor: '#0e0e0e',
                        }}
                    >
                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>camera</span>
                    </button>

                    {/* Flash Button */}
                    <button className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-colors border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                        <span className="material-symbols-outlined">flash_on</span>
                    </button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .scan-line {
                    background: linear-gradient(to bottom, rgba(195, 244, 0, 0), rgba(195, 244, 0, 0.8), rgba(195, 244, 0, 0));
                    animation: scan 2s infinite linear;
                }
                @keyframes scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(400px); }
                }
            `}} />
        </KrishiLayout>
    );
};

export default CropScan;
