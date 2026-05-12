import React, { useState, useRef, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';

const OtpVerification = () => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const inputRefs = [useRef(), useRef(), useRef(), useRef()];

    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        // Move to next input
        if (value && index < 3) {
            inputRefs[index + 1].current.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length === 4) {
            // Handle verification logic
            router.visit('/dokkhota-home');
        }
    };

    return (
        <div className="bg-[#f5f6f7] text-[#2c2f30] font-sans min-h-screen relative overflow-hidden flex flex-col antialiased selection:bg-[#c5fe00] selection:text-[#485e00]">
            <Head title="দখতা - ওটিপি যাচাইকরণ" />
            
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700;800&display=swap');
                
                .font-headline { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Manrope', sans-serif; }
                
                .bg-pattern {
                    background-image: radial-gradient(#c5fe00 1px, transparent 1px);
                    background-size: 24px 24px;
                    opacity: 0.15;
                }
                
                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    display: inline-block;
                    line-height: 1;
                }
            `}} />

            {/* Abstract Organic Backgrounds */}
            <div className="absolute inset-0 bg-pattern pointer-events-none z-0"></div>
            <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-[#c5fe00]/40 rounded-full mix-blend-multiply filter blur-[100px] z-0"></div>
            <div className="absolute top-[40%] -right-[20%] w-[70%] h-[70%] bg-[#decdfa]/50 rounded-full mix-blend-multiply filter blur-[120px] z-0"></div>

            {/* Header */}
            <header className="relative z-10 flex items-center justify-between px-6 py-8 w-full max-w-lg mx-auto">
                <button 
                    onClick={() => window.history.back()}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-[#dadddf]/50 backdrop-blur-md text-[#2c2f30] hover:bg-[#dadddf] transition-colors shadow-[0_4px_0_0_rgba(0,0,0,0.05)] active:scale-95 duration-200"
                >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 600" }}>arrow_back</span>
                </button>
                <h1 className="font-headline text-2xl font-bold tracking-tight text-[#2c2f30] uppercase pr-4">যাচাইকরণ</h1>
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 pb-24">
                <div className="w-full max-w-md bg-white/70 backdrop-blur-2xl rounded-[2rem] p-8 sm:p-10 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.08)] flex flex-col items-center relative overflow-hidden">
                    {/* Structural Accent */}
                    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-[#c5fe00] via-[#c5fe00] to-[#decdfa]"></div>
                    
                    <div className="w-full text-center mt-2 mb-10">
                        <h2 className="font-headline text-[32px] leading-none font-extrabold text-[#2c2f30] tracking-tighter mb-4">
                            ওটিপি কোড দিন
                        </h2>
                        <p className="font-body text-[#595c5d] text-base font-medium leading-relaxed max-w-[280px] mx-auto">
                            আমরা আপনার মোবাইলে একটি <span className="text-[#2c2f30] font-bold">৪ ডিজিটের</span> কোড পাঠিয়েছি
                        </p>
                    </div>

                    {/* Input Fields */}
                    <div className="flex justify-center gap-3 sm:gap-4 mb-10 w-full" dir="ltr">
                        {otp.map((digit, index) => (
                            <input 
                                key={index}
                                ref={inputRefs[index]}
                                className="w-16 h-20 sm:w-20 sm:h-24 text-center font-headline text-4xl font-black bg-[#dadddf] text-[#2c2f30] rounded-2xl focus:outline-none focus:ring-0 focus:shadow-[0_4px_0_0_#c5fe00] transition-shadow border-none placeholder:text-[#abadae]/50" 
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                placeholder="0"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                            />
                        ))}
                    </div>

                    {/* Timer */}
                    <button className="group font-body text-sm font-bold text-[#595c5d] hover:text-[#2c2f30] transition-colors mb-12 flex items-center justify-center gap-2 w-full active:scale-95 duration-200">
                        <span className="material-symbols-outlined text-[18px] group-hover:-rotate-180 transition-transform duration-500" style={{ fontVariationSettings: "'wght' 600" }}>refresh</span>
                        <span>আবার ওটিপি পাঠান</span>
                        <span className="text-[#4c6400] tracking-widest bg-[#c5fe00]/20 px-2 py-1 rounded-md ml-1">(০০:৪৫)</span>
                    </button>

                    {/* Submit Button */}
                    <button 
                        onClick={handleSubmit}
                        className="w-full py-5 rounded-2xl bg-[#c5fe00] text-[#485e00] font-headline text-xl font-bold uppercase tracking-widest shadow-[0_12px_40px_-10px_rgba(197,254,0,0.6)] hover:brightness-105 active:scale-[0.97] transition-all duration-200 flex items-center justify-center gap-3 relative overflow-hidden group"
                    >
                        <span className="relative z-10">যাচাই করুন</span>
                        <span className="material-symbols-outlined relative z-10 group-hover:translate-x-1 transition-transform" style={{ fontVariationSettings: "'wght' 700" }}>check_circle</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                    </button>
                </div>
            </main>
        </div>
    );
};

export default OtpVerification;
