import React, { useState, useRef } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head } from '@inertiajs/react';

const CropScan = () => {
    const [scanned, setScanned] = useState(false);
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [result, setResult] = useState(null);
    const fileInputRef = useRef(null);

    const API_URL = `/krishishathi/identify`;

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Reset states
        setResult(null);
        setScanned(false);
        setLoading(true);

        // Preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);

        // Prepare API request
        const formData = new FormData();
        formData.append('images', file);
        formData.append('organs', 'leaf'); // Default to leaf for better accuracy in crops

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: formData
            });

            if (!response.ok) throw new Error('API Error');

            const data = await response.json();
            
            if (data.results && data.results.length > 0) {
                const topResult = data.results[0];
                setResult({
                    name: topResult.species.scientificNameWithoutAuthor,
                    commonNames: topResult.species.commonNames,
                    score: Math.round(topResult.score * 100),
                    family: topResult.species.family.scientificNameWithoutAuthor
                });
                setScanned(true);
            } else {
                setResult({ error: 'দুঃখিত, কোনো উদ্ভিদ শনাক্ত করা যায়নি।' });
            }
        } catch (error) {
            console.error('Identification failed:', error);
            setResult({ error: 'সার্ভার ত্রুটি। আবার চেষ্টা করুন।' });
        } finally {
            setLoading(false);
        }
    };

    const triggerCapture = () => {
        fileInputRef.current.click();
    };

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - ফসল পরীক্ষা" />

            {/* Full-Height Camera Interface */}
            <div className="relative flex flex-col -mx-6 -mt-4" style={{ minHeight: 'calc(100vh - 140px)' }}>

                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    capture="environment" 
                    className="hidden" 
                />

                {/* Viewfinder Area */}
                <div className="relative flex-1 overflow-hidden flex flex-col items-center justify-center p-6" style={{ background: '#0e0e0e' }}>

                    {/* Image Preview or Default Background */}
                    <div 
                        className="absolute inset-0 transition-opacity duration-700" 
                        style={{
                            backgroundImage: `url('${imagePreview || 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?auto=format&fit=crop&q=80&w=1200'}')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: imagePreview ? 0.6 : 0.4
                        }} 
                    />

                    {/* Guidance Card (Top) */}
                    {!scanned && !loading && (
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-xl p-3 flex items-center justify-around z-20 border border-white/10" style={{ background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(20px)' }}>
                            <div className="flex flex-col items-center gap-1">
                                <span className="material-symbols-outlined text-sm" style={{ color: '#CCFF00' }}>lightbulb</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">সঠিক আলো</span>
                            </div>
                            <div className="w-px h-8 bg-white/10" />
                            <div className="flex flex-col items-center gap-1">
                                <span className="material-symbols-outlined text-sm" style={{ color: '#CCFF00' }}>center_focus_strong</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/50">পাতায় ফোকাস</span>
                            </div>
                        </div>
                    )}

                    {/* Scanning Frame / Loading Indicator */}
                    <div className={`relative w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden z-10 transition-all duration-500 ${loading ? 'scale-105' : 'scale-100'}`} 
                        style={{ 
                            border: `2px solid ${loading ? '#CCFF00' : 'rgba(204,255,0,0.3)'}`, 
                            boxShadow: `0 0 30px ${loading ? 'rgba(204,255,0,0.5)' : 'rgba(204,255,0,0.2)'}, inset 0 0 20px rgba(204,255,0,0.1)` 
                        }}>
                        
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 rounded-tl-2xl" style={{ borderColor: '#CCFF00' }} />
                        <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 rounded-tr-2xl" style={{ borderColor: '#CCFF00' }} />
                        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 rounded-bl-2xl" style={{ borderColor: '#CCFF00' }} />
                        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 rounded-br-2xl" style={{ borderColor: '#CCFF00' }} />

                        {/* Moving Scan Line */}
                        {(loading || scanned) && <div className="absolute top-0 left-0 w-full h-1 scan-line z-20" />}

                        {/* Center Target Icon */}
                        {!loading && !scanned && (
                            <div className="absolute inset-0 flex items-center justify-center animate-pulse">
                                <span className="material-symbols-outlined text-6xl" style={{ color: 'rgba(204,255,0,0.3)' }}>center_focus_weak</span>
                            </div>
                        )}

                        {loading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                                <div className="w-16 h-16 border-4 border-[#CCFF00]/20 border-t-[#CCFF00] rounded-full animate-spin mb-4" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#CCFF00]">পরীক্ষা করা হচ্ছে...</span>
                            </div>
                        )}
                    </div>

                    {/* Result Preview (Slide-up Card) */}
                    {scanned && result && (
                        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-3xl p-5 z-30 flex flex-col gap-4 border border-white/10 animate-in slide-in-from-bottom-10 duration-500" style={{ background: 'rgba(18,18,18,0.9)', backdropFilter: 'blur(30px)' }}>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#CCFF00]/20 shadow-lg shadow-[#CCFF00]/10">
                                    <img alt="Scanned crop" className="w-full h-full object-cover" src={imagePreview} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[#CCFF00]">শনাক্ত করা হয়েছে</span>
                                        <div className="h-px flex-1 bg-[#CCFF00]/20" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white leading-tight">
                                        {result.commonNames && result.commonNames.length > 0 ? result.commonNames[0] : result.name}
                                    </h3>
                                    <p className="text-[10px] text-white/40 italic mt-0.5">{result.name} ({result.family})</p>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">নিশ্চয়তা</span>
                                    <span className="text-xs font-bold text-[#CCFF00]">{result.score}%</span>
                                </div>
                                <div className="h-2 rounded-full overflow-hidden bg-white/5">
                                    <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${result.score}%`, background: '#CCFF00', boxShadow: '0 0 10px #CCFF00' }} />
                                </div>
                            </div>

                            <button 
                                onClick={() => { setScanned(false); setImagePreview(null); setResult(null); }}
                                className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all"
                            >
                                পুনরায় পরীক্ষা করুন
                            </button>
                        </div>
                    )}

                    {result?.error && (
                        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-3xl p-5 z-30 border border-red-500/20 bg-red-500/10 backdrop-blur-xl">
                            <p className="text-sm text-red-400 font-medium text-center">{result.error}</p>
                            <button 
                                onClick={() => { setImagePreview(null); setResult(null); }}
                                className="w-full mt-3 py-2 rounded-xl bg-white/5 text-xs font-bold text-white"
                            >
                                আবার চেষ্টা করুন
                            </button>
                        </div>
                    )}
                </div>

                {/* Action Area (Bottom Bar) */}
                <div className="h-32 w-full flex items-center justify-between px-10 relative z-20 border-t border-white/5" style={{ background: '#0e0e0e' }}>
                    
                    {/* Gallery Button */}
                    <button 
                        onClick={triggerCapture}
                        className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-white/40 hover:text-[#CCFF00] hover:bg-[#CCFF00]/5 transition-all border border-white/5" 
                        style={{ background: 'rgba(255,255,255,0.02)' }}
                    >
                        <span className="material-symbols-outlined text-2xl">photo_library</span>
                        <span className="text-[8px] font-black uppercase tracking-widest mt-1">গ্যালারি</span>
                    </button>

                    {/* Capture Button */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#CCFF00] blur-2xl opacity-20 animate-pulse" />
                        <button
                            onClick={triggerCapture}
                            disabled={loading}
                            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all border-8 active:scale-90 relative z-10 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            style={{
                                background: '#CCFF00',
                                color: '#161e00',
                                borderColor: '#0e0e0e',
                                boxShadow: '0 0 30px rgba(204,255,0,0.3)',
                            }}
                        >
                            <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                                {loading ? 'hourglass_empty' : 'camera'}
                            </span>
                        </button>
                    </div>

                    {/* Info Button */}
                    <button className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-white/40 hover:text-[#CCFF00] hover:bg-[#CCFF00]/5 transition-all border border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <span className="material-symbols-outlined text-2xl">info</span>
                        <span className="text-[8px] font-black uppercase tracking-widest mt-1">সহায়তা</span>
                    </button>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .scan-line {
                    background: linear-gradient(to bottom, rgba(204, 255, 0, 0), rgba(204, 255, 0, 0.8), rgba(204, 255, 0, 0));
                    animation: scan 2s infinite linear;
                }
                @keyframes scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(320px); }
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}} />
        </KrishiLayout>
    );
};

export default CropScan;
