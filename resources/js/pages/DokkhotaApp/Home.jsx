import React from 'react';
import { router, usePage } from '@inertiajs/react';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const Home = () => {
    const { subscriber } = usePage().props;
    const isDesktop = useIsDesktop(768);

    const userName = subscriber?.name || 'ব্যবহারকারী';

    return (
        <Layout>
            {/* Welcome Text */}
            <div className="mb-6 ml-2">
                <h1 className="text-4xl font-[900] font-heading tracking-tighter text-brand-on-surface mb-1">
                    Hey {userName}
                </h1>
                <p className="text-brand-on-surface-variant font-body">
                    আজ আপনার দক্ষতা বৃদ্ধি করতে প্রস্তুত?
                </p>
            </div>

            {/* Hero Card: Continue Learning */}
            <section className="mb-10 relative">
                {/* Organic highlight blob behind card */}
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-brand-primary-container opacity-60 rounded-full mix-blend-multiply blur-3xl z-0" />
                
                <div className="relative z-10 bg-brand-surface-container-highest rounded-xl p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
                    {/* Decorative background image inside card */}
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 opacity-20">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiVsRWD6UE85P9yUqSVz9oO1_eoTh2tWqULjWivcBrazkeq9GQJQrYbh20vWjjbAmXTUcNcinFF5tm5ujoW6SPjfnAHue6XE2pU5hekXKQzra4utySmu2-LptjGI9W7LffQndC1H0ZOidZXXDHyH2wkRF8z7Cp1QlxrSOUJ6tXbJOzI6dWj5ntvJKMXbFk63c_MeItRXLtwYWOyoOzT-3vdoFf3GZsIKHOT1hKGevr7CPkk3iiK2sPvMiAu41PnYYj5MWkmjlI" 
                            className="w-full h-full object-cover rounded-full"
                            alt="Decorative background"
                        />
                    </div>

                    <div className="inline-block px-3 py-1 bg-brand-secondary-container text-brand-on-secondary-container rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                        চলমান
                    </div>
                    
                    <h2 className="text-2xl font-bold font-heading text-brand-on-surface leading-tight mb-2 pr-12">
                        প্রফেশনাল ইমেল রাইটিং
                    </h2>
                    
                    <p className="text-sm text-brand-on-surface-variant mb-6">
                        Module 3: Subject Lines that Work
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-6">
                        <div className="flex justify-between text-xs font-bold mb-2">
                            <span className="text-brand-primary">65% Complete</span>
                            <span className="text-brand-on-surface-variant">15 mins left</span>
                        </div>
                        <div className="h-2 w-full bg-brand-surface-container-high rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-container rounded-full shadow-[0_0_10px_#C6FF00]" 
                                style={{ width: '65%' }}
                            />
                        </div>
                    </div>

                    <button 
                        onClick={() => router.visit('/email-writing')}
                        className="w-full py-6 bg-brand-primary text-brand-on-primary rounded-xl font-heading font-bold text-lg shadow-[0_10px_20px_-10px_#C6FF00] hover:scale-[1.02] transition-transform flex justify-center items-center gap-2"
                    >
                        শেখা শুরু করুন
                        <span className="material-symbols-outlined fill-icon text-xl">play_arrow</span>
                    </button>
                </div>
            </section>

            {/* Explore Skills Grid */}
            <section className="mb-12">
                <h3 className="text-2xl font-bold font-heading mb-6 text-brand-on-surface flex items-center gap-2">
                    <span className="inline-block w-2 h-6 bg-brand-primary-container rounded-full" />
                    দক্ষতা অন্বেষণ করুন
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {/* Skill 1 */}
                    <div 
                        onClick={() => router.visit('/quizzes')}
                        className="bg-brand-surface-container-low rounded-lg p-5 relative overflow-hidden group cursor-pointer hover:bg-brand-surface-variant transition-colors duration-200"
                    >
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-brand-secondary-container opacity-50 rounded-full" />
                        <span className="material-symbols-outlined text-4xl text-brand-secondary mb-4 relative z-10">devices</span>
                        <h4 className="font-bold font-heading text-brand-on-surface relative z-10 leading-tight text-lg">
                            ডিজিটাল<br/>সাক্ষরতা
                        </h4>
                    </div>

                    {/* Skill 2 */}
                    <div 
                        onClick={() => router.visit('/jobs')}
                        className="bg-brand-surface-container-low rounded-lg p-5 relative overflow-hidden group cursor-pointer hover:bg-brand-surface-variant transition-colors duration-200"
                    >
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-brand-primary-container opacity-50 rounded-full" />
                        <span className="material-symbols-outlined text-4xl text-brand-primary mb-4 relative z-10">work</span>
                        <h4 className="font-bold font-heading text-brand-on-surface relative z-10 leading-tight text-lg">
                            ক্যারিয়ারের<br/>মূলকথা
                        </h4>
                    </div>

                    {/* Skill 3 */}
                    <div 
                        onClick={() => router.visit('/quizzes')}
                        className="bg-brand-surface-container-low rounded-lg p-5 relative overflow-hidden group cursor-pointer hover:bg-brand-surface-variant transition-colors duration-200"
                    >
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#ffb74d] opacity-30 rounded-full" />
                        <span className="material-symbols-outlined text-4xl text-[#f57c00] mb-4 relative z-10">account_balance_wallet</span>
                        <h4 className="font-bold font-heading text-brand-on-surface relative z-10 leading-tight text-lg">
                            আর্থিক<br/>সাক্ষরতা
                        </h4>
                    </div>

                    {/* Skill 4 */}
                    <div 
                        onClick={() => router.visit('/quizzes')}
                        className="bg-brand-surface-container-low rounded-lg p-5 relative overflow-hidden group cursor-pointer hover:bg-brand-surface-variant transition-colors duration-200"
                    >
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#4dd0e1] opacity-30 rounded-full" />
                        <span className="material-symbols-outlined text-4xl text-[#0097a7] mb-4 relative z-10">psychology</span>
                        <h4 className="font-bold font-heading text-brand-on-surface relative z-10 leading-tight text-lg">
                            জীবন<br/>দক্ষতা
                        </h4>
                    </div>
                </div>
            </section>

            {/* Quick Tools Scroller */}
            <section className="mb-8">
                <h3 className="text-2xl font-bold font-heading mb-6 text-brand-on-surface flex items-center gap-2">
                    <span className="inline-block w-2 h-6 bg-brand-secondary-container rounded-full" />
                    দ্রুত সরঞ্জাম
                </h3>
                
                <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/20 hover:scrollbar-thumb-black/30">
                    {/* Tool 1 */}
                    <div 
                        onClick={() => router.visit('/email-templates')}
                        className="min-w-[240px] snap-center bg-brand-surface-container-highest rounded-lg p-5 flex flex-col justify-between border border-[#abadae26] shadow-sm cursor-pointer hover:bg-brand-surface-variant transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-brand-secondary-container text-brand-on-secondary-container rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined">description</span>
                            </div>
                            <span className="bg-brand-surface text-brand-on-surface-variant text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                                Template
                            </span>
                        </div>
                        <div>
                            <h4 className="font-bold font-heading text-brand-on-surface mb-1 text-md">
                                সিভি টেমপ্লেট
                            </h4>
                            <p className="text-xs text-brand-on-surface-variant">
                                Build a professional resume in minutes.
                            </p>
                        </div>
                    </div>

                    {/* Tool 2 */}
                    <div 
                        onClick={() => router.visit('/dictionary')}
                        className="min-w-[240px] snap-center bg-brand-surface-container-highest rounded-lg p-5 flex flex-col justify-between border border-[#abadae26] shadow-sm cursor-pointer hover:bg-brand-surface-variant transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-brand-primary-container text-brand-on-primary-container rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined">menu_book</span>
                            </div>
                            <span className="bg-brand-surface text-brand-on-surface-variant text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                                Reference
                            </span>
                        </div>
                        <div>
                            <h4 className="font-bold font-heading text-brand-on-surface mb-1 text-md">
                                ব্যবহারিক অভিধান
                            </h4>
                            <p className="text-xs text-brand-on-surface-variant">
                                Jargon translated into plain English.
                            </p>
                        </div>
                    </div>

                    {/* Tool 3 */}
                    <div 
                        onClick={() => router.visit('/email-writing')}
                        className="min-w-[240px] snap-center bg-brand-surface-container-highest rounded-lg p-5 flex flex-col justify-between border border-[#abadae26] shadow-sm cursor-pointer hover:bg-brand-surface-variant transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-brand-secondary-container text-brand-on-secondary-container rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                            <span className="bg-brand-surface text-brand-on-surface-variant text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                                Course
                            </span>
                        </div>
                        <div>
                            <h4 className="font-bold font-heading text-brand-on-surface mb-1 text-md">
                                ইমেল রাইটিং
                            </h4>
                            <p className="text-xs text-brand-on-surface-variant">
                                প্রফেশনাল ইমেল লেখার কোর্স।
                            </p>
                        </div>
                    </div>

                    {/* Tool 4 */}
                    <div 
                        onClick={() => router.visit('/interview-guide')}
                        className="min-w-[240px] snap-center bg-brand-surface-container-highest rounded-lg p-5 flex flex-col justify-between border border-[#abadae26] shadow-sm cursor-pointer hover:bg-brand-surface-variant transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 bg-brand-primary-container text-brand-on-primary-container rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined">psychology</span>
                            </div>
                            <span className="bg-brand-surface text-brand-on-surface-variant text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                                Guide
                            </span>
                        </div>
                        <div>
                            <h4 className="font-bold font-heading text-brand-on-surface mb-1 text-md">
                                ইন্টারভিউ গাইড
                            </h4>
                            <p className="text-xs text-brand-on-surface-variant">
                                ইন্টারভিউতে সফল হওয়ার গাইড।
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Home;
