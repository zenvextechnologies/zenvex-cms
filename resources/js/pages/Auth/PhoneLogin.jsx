import { Head, useForm, Link, usePage, router } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import UnsubscribeManualModal from '../../components/UnsubscribeManualModal';

export default function PhoneLogin({ brandName, logoUrl, guestModeEnabled, appChargeText }) {
    const { flash } = usePage().props;
    const form = useForm({
        msisdn: '',
    });

    const [showUnsubscribeModal, setShowUnsubscribeModal] = useState(false);
    const [unsubscribeInfo, setUnsubscribeInfo] = useState(null);

    // Parse error message for manual unsubscribe instructions
    useEffect(() => {
        if (flash?.error && flash.error.includes('send SMS')) {
            const match = flash.error.match(/send SMS:\s*(.+?)\s*to\s*(\d+)/i);
            if (match) {
                setUnsubscribeInfo({
                    message: flash.error.split('Please send SMS')[0].trim() + '.',
                    instruction: `${match[1]} to ${match[2]}`
                });
                setShowUnsubscribeModal(true);
            }
        }
    }, [flash?.error]);

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/login/send-otp');
    };

    return (
        <div className="bg-[#f5f6f7] text-[#2c2f30] font-sans min-h-screen flex flex-col antialiased selection:bg-[#c5fe00] selection:text-[#485e00]">
            <Head title={`${brandName} - লগইন`} />
            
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

                    {/* Asymmetric Header / Branding */}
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
                            <h2 className="font-headline font-bold text-3xl mb-8 text-[#2c2f30]">লগইন করুন</h2>
                            
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="block font-sans font-bold text-sm text-[#595c5d] uppercase tracking-wider" htmlFor="mobile">
                                        মোবাইল নম্বর
                                    </label>
                                    <div className="relative flex items-center bg-[#dadddf] rounded-2xl overflow-hidden group transition-all duration-300 focus-within:ring-2 focus-within:ring-[#4c6400] focus-within:shadow-[0_4px_15px_rgba(198,254,0,0.2)]">
                                        <span className="pl-5 pr-3 py-4 font-headline font-bold text-[#2c2f30] border-r border-[#abadae]/20 bg-[#e6e8ea]/50">
                                            +88
                                        </span>
                                        <input 
                                            className="w-full bg-transparent border-none py-4 px-4 font-sans text-lg text-[#2c2f30] placeholder:text-[#757778] focus:ring-0" 
                                            id="mobile" 
                                            name="msisdn" 
                                            placeholder="01XXXXXXXXX" 
                                            type="tel"
                                            value={form.data.msisdn}
                                            onChange={(e) => form.setData('msisdn', e.target.value)}
                                            required
                                        />
                                    </div>
                                    {form.errors.msisdn && <div className="text-xs text-red-500 mt-1">{form.errors.msisdn}</div>}
                                </div>

                                <button 
                                    className="w-full relative group overflow-hidden bg-[#4c6400] text-[#dfff8f] font-headline font-bold text-lg py-5 px-8 rounded-2xl transition-all duration-300 hover:shadow-[0_10px_25px_rgba(198,254,0,0.4)] active:scale-[0.98] mt-4 disabled:opacity-70" 
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#4c6400] to-[#c5fe00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {form.processing ? 'প্রসেসিং...' : 'ওটিপি পাঠান'}
                                        {!form.processing && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
                                    </span>
                                </button>
                            </form>

                            {appChargeText && (
                                <div className="mt-6 text-center text-xs text-[#595c5d]">
                                    {appChargeText}
                                </div>
                            )}

                            {guestModeEnabled && (
                                <div className="mt-4 text-center">
                                    <Link
                                        href="/guest"
                                        className="inline-block text-sm font-headline font-bold text-[#4c6400] hover:underline"
                                    >
                                        অতিথি হিসেবে চালিয়ে যান
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 text-center flex flex-col gap-4">
                        <p className="font-sans text-[#595c5d]">
                            আপনার কোনো অ্যাকাউন্ট নেই? 
                            <a 
                                className="font-headline font-bold text-[#2c2f30] hover:text-[#4c6400] transition-colors border-b-2 border-[#4c6400]/30 hover:border-[#4c6400] pb-0.5 ml-1" 
                                href="/register"
                                onClick={(e) => { e.preventDefault(); router.visit('/register'); }}
                            >
                                সাইন আপ করুন
                            </a>
                        </p>

                        <Link
                            href="/app"
                            className="inline-flex items-center justify-center gap-2 font-headline font-bold text-[#4c6400] hover:text-[#2c2f30] transition-colors"
                        >
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            অ্যাপ ডাউনলোড করুন
                        </Link>
                    </div>
                </div>
            </main>

            {/* Manual Unsubscribe Modal */}
            {showUnsubscribeModal && unsubscribeInfo && (
                <UnsubscribeManualModal
                    message={unsubscribeInfo.message}
                    instruction={unsubscribeInfo.instruction}
                    onClose={() => setShowUnsubscribeModal(false)}
                />
            )}
        </div>
    );
}
