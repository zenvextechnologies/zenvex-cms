import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const EmailWriting = () => {
    const isDesktop = useIsDesktop(768);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

    useEffect(() => {
        axios.get('/api/email-writing')
            .then(res => {
                setData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load email writing data", err);
                setLoading(false);
            });
    }, []);

    const nextLesson = () => {
        if (data && currentLessonIndex < data.sections.length - 1) {
            setCurrentLessonIndex(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            router.visit('/tools'); // Go back to tools or finish screen when done
        }
    };

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-screen">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#C6FF00]"></div>
                </div>
            </Layout>
        );
    }

    if (!data || !data.sections || data.sections.length === 0) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-screen">
                    <p className="text-zinc-500">Data not found.</p>
                </div>
            </Layout>
        );
    }

    const currentLesson = data.sections[currentLessonIndex];
    // Calculate progress based on current index
    const dynamicProgress = Math.round(((currentLessonIndex + 1) / data.sections.length) * 100);

    return (
        <Layout>
            <div className="flex flex-col min-h-[calc(100vh-12rem)] w-full overflow-x-hidden">
                {/* Custom TopAppBar (Hiding the default one in Layout is handled by CSS or props) */}
                <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-3xl shadow-[0_20px_50px_rgba(198,255,0,0.1)] rounded-b-[3rem] border-b border-zinc-100">
                    <button 
                        onClick={() => window.history.back()}
                        className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#C6FF00] shadow-sm hover:scale-105 transition-transform"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-xl font-black tracking-tighter text-zinc-900 font-heading">
                        {data.title}
                    </h1>
                    <button className="w-12 h-12 rounded-full flex items-center justify-center text-zinc-400 hover:scale-105 transition-transform">
                        <span className="material-symbols-outlined">more_vert</span>
                    </button>
                </header>

                <main className="flex-1 pt-28 w-full max-w-4xl mx-auto space-y-8">
                    {/* Progress Bar */}
                    <div className="px-2">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">অগ্রগতি</span>
                            <span className="text-[10px] font-black text-[#C6FF00]">{dynamicProgress}%</span>
                        </div>
                        <div className="h-3 w-full bg-zinc-100 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-[#C6FF00] to-[#4C6400] transition-all duration-1000"
                                style={{ width: `${dynamicProgress}%` }}
                            />
                        </div>
                    </div>

                    {/* Hero Card */}
                    <section className="relative bg-white rounded-xl overflow-hidden p-6 mt-4 z-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-zinc-50 group">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C6FF00] opacity-20 rounded-full blur-3xl z-0 group-hover:scale-150 transition-transform duration-700" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                            <div className="w-full md:w-1/2 aspect-video md:aspect-square rounded-lg overflow-hidden shadow-xl relative border border-zinc-100">
                                <img 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACzlIbsPBjuX4waXxrtt8YBg-Be6k9-06K5x-yz1eUTP6BPIGlqmSim0G8pZFEOuQ8Bxhwy_j0Yqbl0yzmnLGs_59W_m-2z6Wbk_P5e1SIW-vDWWlgway_aoBC--joOPstVECsMEcJWxGrF8BzcXmokakWtFYMF0BwUZhY0N6RiZdHUpaz5l5W_BX2-NwMXzMweVwL-TN5OeLSF41ERY4Ib8uPE9ESp9ffKbkTJttXttBZL4Ve8UXtaIJUdDMf4otwzP5-xET1" 
                                    className="w-full h-full object-cover mix-blend-multiply opacity-90 transform hover:scale-110 transition-transform duration-700"
                                    alt="Module Hero"
                                />
                            </div>
                            <div className="w-full md:w-1/2 space-y-2">
                                <div className="inline-block px-3 py-1 bg-brand-secondary-container text-brand-on-secondary-container text-[10px] font-black uppercase tracking-wider rounded-full">
                                    মডিউল {currentLessonIndex + 1}
                                </div>
                                <h2 className="text-3xl font-black leading-tight tracking-tight text-zinc-900 font-heading">
                                    {currentLesson.title}
                                </h2>
                            </div>
                        </div>
                    </section>

                    {/* Content Section */}
                    <div className="space-y-6 px-2">
                        <p 
                            className="text-base leading-relaxed text-zinc-600 font-medium"
                            dangerouslySetInnerHTML={{ __html: currentLesson.main_point }}
                        />
                        
                        {/* Tip Card */}
                        <div className="relative bg-zinc-50 rounded-lg p-5 overflow-hidden group hover:shadow-[0_8px_25px_rgba(198,255,0,0.15)] transition-all">
                            <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#C6FF00]" />
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-brand-primary-container/20 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined fill-icon text-[#C6FF00]">lightbulb</span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-zinc-900 mb-1 font-heading">টিপ</h3>
                                    <p 
                                        className="text-sm font-medium text-zinc-500 leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: currentLesson.tip }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Good vs Bad Examples */}
                        <div className="space-y-4 pt-4">
                            <h3 className="text-xl font-black text-zinc-900 font-heading">উদাহরণ</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                {/* Bad */}
                                <div className="flex flex-col gap-2 bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                                    <div className="flex items-center gap-2 text-red-600">
                                        <span className="material-symbols-outlined text-sm">cancel</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest">এড়িয়ে চলুন</span>
                                    </div>
                                    <p 
                                        className="text-sm text-zinc-800 bg-white p-3 rounded-md border border-zinc-100 shadow-sm"
                                        dangerouslySetInnerHTML={{ __html: currentLesson.avoid_example }}
                                    />
                                </div>

                                {/* Good */}
                                <div className="flex flex-col gap-2 bg-brand-primary-container/5 border border-brand-primary-container/30 rounded-lg p-4 relative overflow-hidden">
                                    <div className="absolute -top-3 -right-3 w-16 h-16 bg-[#C6FF00] opacity-10 rounded-full blur-xl z-0" />
                                    <div className="flex items-center gap-2 text-[#C6FF00] z-10">
                                        <span className="material-symbols-outlined text-sm">check_circle</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest">সঠিক নিয়ম</span>
                                    </div>
                                    <p 
                                        className="text-sm font-black text-zinc-900 bg-white p-3 rounded-md border border-brand-primary-container/20 shadow-sm z-10"
                                        dangerouslySetInnerHTML={{ __html: currentLesson.correct_example }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Action */}
                    <div className="pt-8 pb-12 px-2">
                        <button 
                            onClick={nextLesson}
                            className="w-full bg-[#C6FF00] text-black font-black text-lg py-5 rounded-full shadow-[0_10px_30px_rgba(198,255,0,0.3)] hover:bg-[#4C6400] hover:text-[#C6FF00] hover:shadow-[0_15px_40px_rgba(198,255,0,0.5)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                        >
                            {currentLessonIndex < data.sections.length - 1 ? 'পরবর্তী পাঠ' : 'শেষ করুন'}
                            <span className="material-symbols-outlined">
                                {currentLessonIndex < data.sections.length - 1 ? 'arrow_forward' : 'done_all'}
                            </span>
                        </button>
                    </div>
                </main>
            </div>
        </Layout>
    );
};

export default EmailWriting;
