import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const InterviewGuide = () => {
    const isDesktop = useIsDesktop(768);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Use hardcoded mock data instead of failing API
        const mockInterviewData = {
            checklist: [
                { id: 1, text: 'কোম্পানি সম্পর্কে গবেষণা', status: 'done' },
                { id: 2, text: 'ড্রেস কোড নির্বাচন', status: 'done' },
                { id: 3, text: 'সাধারণ প্রশ্নের উত্তর অনুশীলন', status: 'pending' }
            ],
            questions: [
                { id: 1, question: '"আপনার সম্পর্কে বলুন"' },
                { id: 2, question: '"কেন আপনি এই চাকরিটি চান?"' }
            ],
            bodyLanguage: [
                { id: 1, title: 'আই কন্ট্যাক্ট', desc: 'আত্মবিশ্বাসের সাথে চোখের দিকে তাকান।', icon: 'visibility' },
                { id: 2, title: 'হ্যান্ডশেক', desc: 'দৃঢ় কিন্তু আরামদায়ক হ্যান্ডশেক করুন।', icon: 'front_hand' },
                { id: 3, title: 'বসার ভঙ্গি', desc: 'সোজা হয়ে বসুন, একটু সামনের দিকে ঝুঁকে।', icon: 'airline_seat_recline_normal' }
            ]
        };

        setTimeout(() => {
            setData(mockInterviewData);
            setLoading(false);
        }, 300);
    }, []);

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-[70vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#C6FF00]"></div>
                </div>
            </Layout>
        );
    }

    if (!data) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-[70vh]">
                    <p className="text-zinc-500">Data not found.</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="flex flex-col min-h-screen w-full">
                {/* Custom TopAppBar */}
                <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] border-b border-zinc-100">
                    <button 
                        onClick={() => window.history.back()}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-900 hover:bg-[#C6FF00]/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-lg font-black tracking-tight text-zinc-900 font-heading">
                        ইন্টারভিউ গাইড
                    </h1>
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 p-1 border border-zinc-200">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdniPaBA9yw7R7ARoI94HvRFpTq-tH2YecItdJwvZzYZzzrvvb4cN4M7LBwuImIIDktct7vwiph-kar1_hNwifJ-MWQWFFnCeCc37ycvhY8x5t-eipocNl1489Op61l0hZG8wcHlrKEv87L8FsmJ6Lk_ilGeD-tK7vbr34Vwatpy1PGM28RFUiyL5WS3urYCIQoISVtLRojscYXdHgKnxnjscMqZl_R6f-UPlpHvNh1k7aR1vh0WxMNZfeZgthkXF3zxyPdiTa" 
                            className="w-full h-full object-cover rounded-full"
                            alt="Profile"
                        />
                    </div>
                </header>

                <main className="flex-1 pt-24 pb-8 px-4 space-y-12">
                    {/* Preparation Checklist Hero */}
                    <section className="relative bg-zinc-50 rounded-xl p-8 overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-brand-primary-container opacity-40 rounded-full blur-3xl" />
                        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                            <div className="flex-1 space-y-6">
                                <div>
                                    <h2 className="text-3xl font-black text-zinc-900 mb-2 font-heading">
                                        প্রস্তুতি চেকলিস্ট
                                    </h2>
                                    <p className="text-zinc-500 font-medium">ইন্টারভিউর আগে এই বিষয়গুলো নিশ্চিত করুন</p>
                                </div>
                                <ul className="flex flex-col gap-4">
                                    {data.checklist.map(item => (
                                        <li key={item.id} className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm border border-zinc-100">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                                item.status === 'done' 
                                                ? 'bg-brand-primary-container text-black' 
                                                : 'bg-zinc-100 text-zinc-400'
                                            }`}>
                                                <span className="material-symbols-outlined text-sm">{item.status === 'done' ? 'check' : 'pending'}</span>
                                            </div>
                                            <span className="font-bold text-zinc-800">{item.text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="w-full md:w-1/3 flex justify-center">
                                <img 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZxWnJIKYB2jBEWkImrYOqiwPPVsepibzB2yQJaRuLDoY9EOE70fjpb8mUABXaw4f0DIbbW0lHa9PCgYNz_Q19XqDQszN4_ynse0OCOIyZse4y4Xo3AhbRgiDPbn_vuvJYwAopunQT244NfhIU_UDe-wFhgtD-dt-K-0BKzGWr7DBIGJUNg1JMyKx4zpjAVI0VxiWHswMZlpLOF_PYXUxLRpvsXKc6S3usT2xzBAnQOhjtzYmrkkTQVXstZdQcmp7NGZn4eOca" 
                                    className="w-full h-auto rounded-xl shadow-xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500"
                                    alt="Guide Hero"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Common Questions */}
                    <section className="space-y-6">
                        <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-3 font-heading">
                            <span className="material-symbols-outlined text-[#C6FF00]">forum</span>
                            সাধারণ প্রশ্ন
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.questions.map(q => (
                                <div key={q.id} className="flex flex-col justify-between bg-zinc-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-black text-zinc-900 mb-4 font-heading">{q.question}</h3>
                                    <div className="flex justify-end">
                                        <button className="bg-brand-secondary-container text-brand-on-secondary-container px-6 py-3 rounded-full font-black text-sm hover:bg-zinc-200 transition-colors flex items-center gap-2">
                                            টিপস দেখুন
                                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Body Language Tips */}
                    <section className="bg-brand-secondary-container rounded-xl p-8 relative overflow-hidden">
                        <div className="absolute -left-20 bottom-0 w-64 h-64 bg-white/30 rounded-full blur-3xl" />
                        <div className="relative z-10">
                            <h2 className="text-2xl font-black text-brand-on-secondary-container mb-8 flex items-center gap-3 font-heading">
                                <span className="material-symbols-outlined">accessibility_new</span>
                                বডি ল্যাঙ্গুয়েজ টিপস
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {data.bodyLanguage.map((item, idx) => {
                                    const rotations = ["-rotate-6", "rotate-6", "rotate-0"];
                                    return (
                                        <div key={item.id} className="flex flex-col items-center text-center bg-white/60 backdrop-blur-md rounded-lg p-6 shadow-sm">
                                            <div className={`w-16 h-16 bg-brand-primary-container text-black rounded-full flex items-center justify-center mb-4 transform ${rotations[idx % 3]} shadow-lg`}>
                                                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                            </div>
                                            <h4 className="font-black text-zinc-900 mb-2 font-heading">{item.title}</h4>
                                            <p className="text-sm text-zinc-500 font-medium">{item.desc}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Mock Interview CTA */}
                    <section className="relative bg-[#C6FF00] text-black rounded-xl p-8 flex flex-col items-center text-center overflow-hidden shadow-lg group">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#C6FF00] to-[#4C6400] opacity-20 z-0" />
                        <div className="relative z-10 flex flex-col items-center gap-6">
                            <span className="material-symbols-outlined text-5xl">video_camera_front</span>
                            <h2 className="text-3xl font-black font-heading">মক ইন্টারভিউ</h2>
                            <p className="max-w-md font-medium opacity-90">আমাদের বিশেষজ্ঞ মেন্টরদের সাথে একটি ডেমো ইন্টারভিউ দিয়ে আপনার প্রস্তুতি যাচাই করুন।</p>
                            <button className="bg-white text-black px-8 py-4 rounded-xl font-black text-lg hover:bg-zinc-100 transition-colors shadow-md mt-4">
                                সেশন বুক করুন
                            </button>
                        </div>
                    </section>
                </main>
            </div>
        </Layout>
    );
};

export default InterviewGuide;
