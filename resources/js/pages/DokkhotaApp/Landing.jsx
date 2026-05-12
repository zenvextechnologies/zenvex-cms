import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

const Landing = () => {
    const features = [
        {
            title: 'ইমেইল রাইটিং',
            description: 'পেশাদার ইমেইল লেখার সহজ এবং কার্যকরী উপায় শিখুন। যেকোনো পরিস্থিতির জন্য নিখুঁত ইমেইল তৈরি করুন।',
            icon: 'mail',
            color: 'bg-[#c5fe00]',
            link: '/dokkhota/login'
        },
        {
            title: 'ইন্টারভিউ গাইড',
            description: 'চাকরির ইন্টারভিউতে আত্মবিশ্বাসের সাথে কথা বলার কৌশল এবং কমন প্রশ্নের উত্তর জানুন।',
            icon: 'record_voice_over',
            color: 'bg-[#decdfa]',
            link: '/dokkhota/login'
        },
        {
            title: 'ডিকশনারি',
            description: 'কঠিন শব্দের সহজ অর্থ এবং তার সঠিক ব্যবহার শিখে নিজের শব্দভাণ্ডার সমৃদ্ধ করুন।',
            icon: 'menu_book',
            color: 'bg-[#dadddf]',
            link: '/dokkhota/login'
        },
        {
            title: 'চাকরি ও ক্যারিয়ার',
            description: 'আপনার স্কিলের সাথে মানানসই চাকরির খবর এবং ক্যারিয়ার গাইডলাইন পান এক জায়গায়।',
            icon: 'work',
            color: 'bg-[#decdfa]',
            link: '/dokkhota/login'
        },
        {
            title: 'স্কিল কুইজ',
            description: 'বিভিন্ন বিষয়ের ওপর কুইজে অংশ নিন এবং নিজের দক্ষতা যাচাই করে সার্টিফিকেট অর্জন করুন।',
            icon: 'quiz',
            color: 'bg-[#c5fe00]',
            link: '/dokkhota/login'
        },
        {
            title: 'প্রয়োজনীয় টুলস',
            description: 'দৈনন্দিন কাজকে সহজ করতে আমাদের স্মার্ট টুলসগুলো ব্যবহার করুন এবং সময় সাশ্রয় করুন।',
            icon: 'construction',
            color: 'bg-[#dadddf]',
            link: '/dokkhota/login'
        }
    ];

    return (
        <div className="bg-[#f5f6f7] text-[#2c2f30] font-sans min-h-screen selection:bg-[#c5fe00] selection:text-[#485e00] overflow-x-hidden">
            <Head title="দখতা - আপনার দক্ষতা বৃদ্ধির বিশ্বস্ত মাধ্যম" />
            
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Space+Grotesk:wght@500;700;800&display=swap');
                
                .font-headline { font-family: 'Space Grotesk', sans-serif; }
                .font-body { font-family: 'Manrope', sans-serif; }
                
                .material-symbols-outlined {
                    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
                    display: inline-block;
                    line-height: 1;
                }

                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                    100% { transform: translateY(0px); }
                }

                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}} />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f6f7]/80 backdrop-blur-xl border-b border-[#2c2f30]/5 px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="font-headline font-extrabold text-2xl tracking-tighter">দখতা</div>
                    <div className="flex items-center gap-6">
                        <Link href="/dokkhota/login" className="font-headline font-bold text-[#2c2f30] hover:text-[#4c6400] transition-colors">লগইন</Link>
                        <Link 
                            href="/dokkhota/register" 
                            className="bg-[#4c6400] text-[#dfff8f] font-headline font-bold py-2.5 px-6 rounded-full hover:shadow-lg transition-all active:scale-95"
                        >
                            শুরু করুন
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-32 pb-20 px-6 overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-[#c5fe00] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
                <div className="absolute bottom-0 -right-20 w-[400px] h-[400px] bg-[#decdfa] rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 bg-[#4c6400]/10 text-[#4c6400] font-headline font-bold py-2 px-4 rounded-full text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4c6400] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4c6400]"></span>
                            </span>
                            আপনার ক্যারিয়ার গাইড
                        </div>
                        
                        <h1 className="font-headline font-extrabold text-6xl sm:text-7xl leading-[1.1] tracking-tighter text-[#2c2f30]">
                            নিজের দক্ষতাকে <br />
                            <span className="text-[#4c6400] relative">
                                নতুন উচ্চতায়
                                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#c5fe00]/40" viewBox="0 0 300 20" fill="none" preserveAspectRatio="none">
                                    <path d="M5 15C50 5 150 5 295 15" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
                                </svg>
                            </span> <br />
                            নিয়ে যান
                        </h1>
                        
                        <p className="font-body text-xl text-[#595c5d] max-w-lg leading-relaxed">
                            দখতা অ্যাপের মাধ্যমে শিখুন ইমেইল রাইটিং, ইন্টারভিউ টিপস এবং আরও অনেক কিছু। আজই শুরু করুন আপনার সফলতার যাত্রা।
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link 
                                href="/dokkhota/register" 
                                className="group relative overflow-hidden bg-[#4c6400] text-[#dfff8f] font-headline font-bold text-xl py-5 px-10 rounded-2xl transition-all hover:shadow-2xl active:scale-95 text-center"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-[#4c6400] to-[#c5fe00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    ফ্রি রেজিস্ট্রেশন করুন
                                    <span className="material-symbols-outlined">rocket_launch</span>
                                </span>
                            </Link>
                            <Link 
                                href="/dokkhota/login" 
                                className="font-headline font-bold text-xl py-5 px-10 rounded-2xl border-2 border-[#2c2f30]/10 hover:border-[#2c2f30] transition-all text-center"
                            >
                                বিস্তারিত জানুন
                            </Link>
                        </div>

                        <div className="flex items-center gap-4 text-[#595c5d]">
                            <div className="flex -space-x-3">
                                {[1,2,3,4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[#dadddf] flex items-center justify-center overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                                    </div>
                                ))}
                            </div>
                            <span className="font-body text-sm font-bold">১০,০০০+ মানুষ শিখছে আমাদের সাথে</span>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative z-10 animate-float">
                            <div className="bg-white p-4 rounded-[2.5rem] shadow-2xl rotate-3">
                                <img 
                                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" 
                                    alt="Learning Experience" 
                                    className="rounded-[2rem] w-full h-[500px] object-cover"
                                />
                                {/* Overlay Floating Card */}
                                <div className="absolute -left-10 bottom-20 bg-[#eff1f2] p-6 rounded-3xl shadow-xl -rotate-6 max-w-[200px] border-4 border-white">
                                    <span className="material-symbols-outlined text-4xl text-[#4c6400] mb-2">stars</span>
                                    <div className="font-headline font-bold text-lg leading-tight">সেরা কোর্সসমূহ</div>
                                    <div className="font-body text-xs text-[#595c5d] mt-1">সবগুলোই এখন আপনার হাতের নাগালে</div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#c5fe00] rounded-full mix-blend-multiply opacity-50 blur-2xl animate-pulse"></div>
                        <div className="absolute top-1/2 -left-20 w-40 h-40 bg-[#decdfa] rounded-full mix-blend-multiply opacity-40 blur-3xl"></div>
                    </div>
                </div>
            </header>

            {/* Features Grid */}
            <section className="py-24 px-6 relative bg-white rounded-[4rem] mx-4 shadow-[0_-20px_50px_rgba(0,0,0,0.02)]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="font-headline font-extrabold text-5xl mb-6 tracking-tighter">আমাদের ফিচারসমূহ</h2>
                        <p className="font-body text-lg text-[#595c5d]">
                            দখতা অ্যাপে আপনি পাবেন এমন সব ফিচার যা আপনার প্রফেশনাল লাইফকে সহজ করে তুলবে।
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div 
                                key={index} 
                                className="group p-8 rounded-[2.5rem] bg-[#f5f6f7] hover:bg-[#eff1f2] transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-[#4c6400]/10"
                            >
                                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                                    <span className="material-symbols-outlined text-3xl text-[#2c2f30]">{feature.icon}</span>
                                </div>
                                <h3 className="font-headline font-bold text-2xl mb-4 text-[#2c2f30]">{feature.title}</h3>
                                <p className="font-body text-[#595c5d] leading-relaxed mb-6">
                                    {feature.description}
                                </p>
                                <Link 
                                    href={feature.link} 
                                    className="inline-flex items-center gap-2 font-headline font-bold text-[#4c6400] group/link"
                                >
                                    আরও জানুন 
                                    <span className="material-symbols-outlined text-lg group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* App Experience / Showcase */}
            <section className="py-32 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-[#4c6400] rounded-[4rem] p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 shadow-[0_30px_100px_rgba(76,100,0,0.2)]">
                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#c5fe00]/20 to-transparent rounded-full translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full -translate-x-1/4 translate-y-1/4"></div>

                        <div className="flex-1 relative z-10 text-center lg:text-left">
                            <h2 className="font-headline font-extrabold text-5xl lg:text-6xl text-[#dfff8f] mb-8 tracking-tighter">
                                আজই আপনার <br /> যাত্রা শুরু করুন
                            </h2>
                            <p className="font-body text-xl text-[#dfff8f]/80 mb-10 max-w-lg leading-relaxed">
                                হাজারো মানুষ তাদের ক্যারিয়ারের নতুন মোড় নিচ্ছে দখতা অ্যাপের সাথে। আপনি কেন পিছিয়ে থাকবেন?
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
                                <Link href="/dokkhota/register" className="bg-[#c5fe00] text-[#2c2f30] font-headline font-extrabold py-5 px-10 rounded-2xl hover:bg-white hover:shadow-xl transition-all active:scale-95 text-lg">
                                    ফ্রি একাউন্ট খুলুন
                                </Link>
                                <div className="flex flex-col justify-center">
                                    <div className="flex text-[#c5fe00] mb-1">
                                        {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-xl">star</span>)}
                                    </div>
                                    <span className="text-[#dfff8f]/60 font-body text-sm">৪৮০+ পজিটিভ রিভিউ</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 relative group">
                            <div className="relative z-10 scale-110 lg:scale-125 rotate-6 group-hover:rotate-0 transition-transform duration-700">
                                <div className="bg-white/10 backdrop-blur-2xl p-6 rounded-[3rem] border border-white/20 shadow-2xl">
                                    <img 
                                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
                                        alt="Dashboard Preview" 
                                        className="rounded-[2rem] w-full"
                                    />
                                </div>
                            </div>
                            {/* Floating Element */}
                            <div className="absolute -right-4 top-1/4 bg-white p-4 rounded-2xl shadow-xl z-20 -rotate-12 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#c5fe00] rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-sm">trending_up</span>
                                    </div>
                                    <div className="font-headline font-bold text-sm">৮০% স্কিল ইম্প্রুভমেন্ট</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t border-[#2c2f30]/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-6 text-center md:text-left">
                        <div className="font-headline font-extrabold text-3xl tracking-tighter">দখতা</div>
                        <p className="font-body text-[#595c5d] max-w-xs leading-relaxed">
                            একটি আধুনিক প্লাটফর্ম যা আপনাকে আজকের প্রতিযোগিতামূলক বিশ্বে টিকে থাকতে সাহায্য করবে।
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-10">
                        <div className="space-y-4">
                            <h4 className="font-headline font-bold text-lg">কোম্পানি</h4>
                            <ul className="space-y-2 font-body text-[#595c5d]">
                                <li><a href="#" className="hover:text-[#4c6400]">আমাদের সম্পর্কে</a></li>
                                <li><a href="#" className="hover:text-[#4c6400]">ফিচারসমূহ</a></li>
                                <li><a href="#" className="hover:text-[#4c6400]">যোগাযোগ</a></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-headline font-bold text-lg">আইনি</h4>
                            <ul className="space-y-2 font-body text-[#595c5d]">
                                <li><a href="#" className="hover:text-[#4c6400]">প্রাইভেসি পলিসি</a></li>
                                <li><a href="#" className="hover:text-[#4c6400]">শর্তাবলী</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-[#2c2f30]/5 text-center font-body text-[#abadae] text-sm">
                    © ২০২৬ দখতা অ্যাপ। সর্বস্বত্ব সংরক্ষিত।
                </div>
            </footer>
        </div>
    );
};

export default Landing;
