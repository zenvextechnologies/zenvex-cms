import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import axios from 'axios';

const Register = () => {
    const { flash } = usePage().props;
    const [data, setFormData] = useState({
        name: '',
        msisdn: '',
        source: 'dokkhota'
    });
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const setData = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        try {
            const response = await axios.post('/login/send-otp', data);
            if (response.data.redirect) {
                router.visit(response.data.redirect);
            } else if (response.data.status === 'success') {
                // If it doesn't redirect automatically, we might need to handle it
                // For example, if it sends to OTP verification page
                router.visit('/dokkhota/verify-otp?msisdn=' + data.msisdn);
            }
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="bg-[#f5f6f7] text-[#2c2f30] font-sans min-h-screen flex flex-col antialiased selection:bg-[#c5fe00] selection:text-[#485e00]">
            <Head title="দখতা - সাইন আপ" />
            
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
                            দখতা
                        </h1>

                        <div 
                            className="absolute right-0 top-0 translate-x-4 -translate-y-6 rotate-6 w-24 h-24 bg-[#dadddf] rounded-full overflow-hidden shadow-[0_10px_20px_rgba(0,0,0,0.1)] border-4 border-white"
                            style={{ 
                                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCuWRUl6qhksAOQ8eTBt9Zyzi0Zk_jEi9wlOjWZbRlmQTJoHcZUQ8tXh5-Cnr6CMMtcDItmPi5y3ILTNODJ05EHMRhBNpBZZL3BVaUKLGlGBaBEMFAEa9jPqABu9aOGZnkh3fc2CgC910TF3YWk6vxuUbAuJMpD-aCOR59FBLFYACj-mro9Vx_Lbe1UCtHomLwMwn7tw6dEdgZR0B_jJSlHenQP4K9M7NFvuvakd6YI5akruHno_059m0hPf9toRl0Pk6mLLO84')",
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        />
                    </div>

                    <div className="bg-[#eff1f2] rounded-[2rem] p-8 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative overflow-hidden">
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#decdfa] rounded-full blur-3xl opacity-40"></div>
                        
                        <div className="relative z-10">
                            <h2 className="font-headline font-bold text-3xl mb-8 text-[#2c2f30]">একাউন্ট খুলুন</h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-3">
                                    <label className="block font-sans font-bold text-sm text-[#595c5d] uppercase tracking-wider" htmlFor="name">
                                        আপনার নাম
                                    </label>
                                    <div className="relative flex items-center bg-[#dadddf] rounded-2xl overflow-hidden group transition-all duration-300 focus-within:ring-2 focus-within:ring-[#4c6400] focus-within:shadow-[0_4px_15px_rgba(198,254,0,0.2)]">
                                        <input 
                                            className="w-full bg-transparent border-none py-4 px-6 font-sans text-lg text-[#2c2f30] placeholder:text-[#757778] focus:ring-0" 
                                            id="name" 
                                            name="name" 
                                            placeholder="আপনার নাম লিখুন" 
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                        />
                                    </div>
                                    {errors.name && <div className="text-xs text-red-500 mt-1">{errors.name}</div>}
                                </div>

                                <div className="space-y-3">
                                    <label className="block font-sans font-bold text-sm text-[#595c5d] uppercase tracking-wider" htmlFor="mobile">
                                        মোবাইল নম্বর
                                    </label>
                                    <div className="relative flex items-center bg-[#dadddf] rounded-2xl overflow-hidden group transition-all duration-300 focus-within:ring-2 focus-within:ring-[#4c6400] focus-within:shadow-[0_4px_15px_rgba(198,254,0,0.2)]">
                                        <span className="pl-5 pr-3 py-4 font-headline font-bold text-[#2c2f30] border-r border-[#abadae]/20 bg-[#e6e8ea]/50">
                                            +880
                                        </span>
                                        <input 
                                            className="w-full bg-transparent border-none py-4 px-4 font-sans text-lg text-[#2c2f30] placeholder:text-[#757778] focus:ring-0" 
                                            id="mobile" 
                                            name="msisdn" 
                                            placeholder="1XXXXXXXXX" 
                                            type="tel"
                                            value={data.msisdn}
                                            onChange={(e) => setData('msisdn', e.target.value)}
                                            required
                                        />
                                    </div>
                                    {errors.msisdn && <div className="text-xs text-red-500 mt-1">{errors.msisdn}</div>}
                                </div>

                                <button 
                                    className="w-full relative group overflow-hidden bg-[#4c6400] text-[#dfff8f] font-headline font-bold text-lg py-5 px-8 rounded-2xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(198,254,0,0.4)] active:scale-[0.98] mt-4 disabled:opacity-70" 
                                    type="submit"
                                    disabled={processing}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#4c6400] to-[#c5fe00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {processing ? 'প্রসেসিং...' : 'ওটিপি পাঠান'}
                                        {!processing && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="font-sans text-[#595c5d]">
                            আপনার কি একাউন্ট আছে? 
                            <a 
                                className="font-headline font-bold text-[#2c2f30] hover:text-[#4c6400] transition-colors border-b-2 border-[#4c6400]/30 hover:border-[#4c6400] pb-0.5 ml-1" 
                                href="/dokkhota/login"
                                onClick={(e) => { e.preventDefault(); router.visit('/dokkhota/login'); }}
                            >
                                লগইন করুন
                            </a>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Register;
