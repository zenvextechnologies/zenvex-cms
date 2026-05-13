import { Head, useForm, usePage, router } from '@inertiajs/react';
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

export default function VerifyOtp({ brandName, pending, logoUrl }) {
    const { flash } = usePage().props;
    const [otp, setOtp] = useState(['', '', '', '', '', '']); // Default to 6 digits for generic auth
    const [timer, setTimer] = useState(59);
    const inputRefs = useRef([]);

    const form = useForm({
        otp: '',
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Update form data whenever otp array changes
    useEffect(() => {
        form.setData('otp', otp.join(''));
    }, [otp]);

    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        if (value && index < otp.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/login/verify');
    };

    const handleResend = (e) => {
        e.preventDefault();
        if (timer === 0) {
            form.post('/login/send-otp', {
                data: { msisdn: pending },
                preserveScroll: true,
                onSuccess: () => setTimer(59)
            });
        }
    };

    return (
        <div className="bg-[#f5f6f7] text-[#2c2f30] font-sans min-h-screen flex flex-col antialiased selection:bg-[#c5fe00] selection:text-[#485e00]">
            <Head title={`${brandName} - ওটিপি যাচাই`} />
            
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Space+Grotesk:wght@500;700;800&display=swap');
                
                .font-headline { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Manrope', sans-serif; }
                
                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    display: inline-block;
                    line-height: 1;
                }
            `}} />

            <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
                <div className="w-full max-w-md">
                    {/* Flash messages */}
                    {flash?.error && (
                        <div className="mb-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 ring-1 ring-red-500/20">
                            {flash.error}
                        </div>
                    )}
                    {flash?.status && (
                        <div className="mb-4 rounded-xl bg-green-500/10 px-4 py-3 text-sm text-green-700 ring-1 ring-green-500/20">
                            {flash.status}
                        </div>
                    )}

                    <div className="relative mb-12 flex justify-start">
                        <div className="absolute -top-10 -left-6 w-32 h-32 bg-[#c5fe00] rounded-full blur-2xl opacity-70 mix-blend-multiply pointer-events-none"></div>
                        <div className="absolute top-4 left-10 w-24 h-24 bg-[#decdfa] rounded-full blur-xl opacity-60 mix-blend-multiply pointer-events-none"></div>
                        
                        <h1 className="relative z-10 font-headline font-extrabold text-5xl tracking-tighter text-[#2c2f30]">
                            {brandName}
                        </h1>

                        {logoUrl && (
                            <div 
                                className="absolute right-0 top-0 translate-x-4 -translate-y-6 rotate-6 w-24 h-24 bg-[#dadddf] rounded-full overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.1)] border-4 border-white"
                                style={{ 
                                    backgroundImage: `url('${logoUrl}')`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            />
                        )}
                    </div>

                    <div className="bg-[#eff1f2] rounded-[2rem] p-8 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative overflow-hidden">
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#decdfa] rounded-full blur-3xl opacity-40"></div>
                        
                        <div className="relative z-10">
                            <h2 className="font-headline font-bold text-3xl mb-2 text-[#2c2f30]">ওটিপি যাচাই করুন</h2>
                            <p className="font-body text-[#595c5d] mb-10 leading-relaxed">
                                আমরা আপনার মোবাইলে (<span className="text-[#2c2f30] font-bold">{pending}</span>) একটি কোড পাঠিয়েছি। কোডটি এখানে লিখুন।
                            </p>
                            
                            <form onSubmit={handleSubmit} className="space-y-10">
                                <div className="flex justify-between gap-2">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={(el) => (inputRefs.current[index] = el)}
                                            type="text"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleChange(index, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(index, e)}
                                            className="w-full aspect-square text-center font-headline font-bold text-2xl bg-[#dadddf] rounded-xl border-none focus:ring-4 focus:ring-[#c5fe00] focus:bg-white transition-all duration-300 px-0"
                                        />
                                    ))}
                                </div>
                                {form.errors.otp && <div className="text-xs text-red-500 -mt-6">{form.errors.otp}</div>}

                                <div className="flex flex-col gap-6">
                                    <button 
                                        className="w-full relative group overflow-hidden bg-[#4c6400] text-[#dfff8f] font-headline font-bold text-lg py-5 px-8 rounded-2xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(198,254,0,0.4)] active:scale-[0.98] disabled:opacity-70" 
                                        type="submit"
                                        disabled={form.processing || form.data.otp.length < otp.length}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-[#4c6400] to-[#c5fe00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {form.processing ? 'যাচাই করা হচ্ছে...' : 'যাচাই করুন'}
                                            {!form.processing && <span className="material-symbols-outlined text-[20px]">verified_user</span>}
                                        </span>
                                    </button>

                                    <div className="text-center">
                                        <p className="font-body text-[#595c5d] mb-2">কোড পাননি?</p>
                                        <button 
                                            type="button"
                                            disabled={timer > 0 || form.processing}
                                            className={`font-headline font-bold text-lg transition-colors ${timer > 0 ? 'text-[#abadae]' : 'text-[#2c2f30] hover:text-[#4c6400] border-b-2 border-[#4c6400]'}`}
                                            onClick={handleResend}
                                        >
                                            {timer > 0 ? `পুনরায় পাঠান (০:${timer.toString().padStart(2, '0')})` : 'পুনরায় কোড পাঠান'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <button 
                            className="font-headline font-bold text-[#595c5d] hover:text-[#2c2f30] transition-colors flex items-center justify-center gap-2 mx-auto"
                            onClick={() => router.visit('/')}
                        >
                            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                            নম্বর পরিবর্তন করুন
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
