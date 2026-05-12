import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';
import useIsDesktop from '../../hooks/useIsDesktop';

const InterviewGuide = () => {
    const isDesktop = useIsDesktop(768);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    useEffect(() => {
        axios.get('/api/interview-guide')
            .then(res => {
                setData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load interview guide data", err);
                setLoading(false);
            });
    }, []);

    const nextStep = () => {
        if (data && currentStepIndex < data.steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            router.visit('/tools'); // Go back when finished
        }
    };

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-[70vh]">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#C6FF00]"></div>
                </div>
            </Layout>
        );
    }

    if (!data || !data.steps || data.steps.length === 0) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-[70vh]">
                    <p className="text-zinc-500">Data not found.</p>
                </div>
            </Layout>
        );
    }

    const currentStep = data.steps[currentStepIndex];
    const dynamicProgress = Math.round(((currentStepIndex + 1) / data.steps.length) * 100);

    return (
        <Layout>
            <div className="flex flex-col min-h-screen w-full bg-white overflow-x-hidden">
                {/* Header */}
                <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.06)] border-b border-zinc-100">
                    <button 
                        onClick={() => window.history.back()}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-900 hover:bg-[#C6FF00]/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-lg font-black tracking-tight text-zinc-900 font-heading">
                        {data.title}
                    </h1>
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 p-1 border border-zinc-200">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdniPaBA9yw7R7ARoI94HvRFpTq-tH2YecItdJwvZzYZzzrvvb4cN4M7LBwuImIIDktct7vwiph-kar1_hNwifJ-MWQWFFnCeCc37ycvhY8x5t-eipocNl1489Op61l0hZG8wcHlrKEv87L8FsmJ6Lk_ilGeD-tK7vbr34Vwatpy1PGM28RFUiyL5WS3urYCIQoISVtLRojscYXdHgKnxnjscMqZl_R6f-UPlpHvNh1k7aR1vh0WxMNZfeZgthkXF3zxyPdiTa" 
                            className="w-full h-full object-cover rounded-full"
                            alt="Profile"
                        />
                    </div>
                </header>

                <main className="flex-1 pt-24 pb-8 px-4 max-w-4xl mx-auto w-full space-y-8">
                    {/* Progress Bar */}
                    <div className="px-2">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">প্রস্তুতির অগ্রগতি</span>
                            <span className="text-[10px] font-black text-[#C6FF00]">{dynamicProgress}%</span>
                        </div>
                        <div className="h-3 w-full bg-zinc-100 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-[#C6FF00] to-[#4C6400] transition-all duration-1000"
                                style={{ width: `${dynamicProgress}%` }}
                            />
                        </div>
                    </div>

                    {/* Content Section */}
                    <section className="relative bg-zinc-50 rounded-xl p-8 overflow-hidden shadow-sm border border-zinc-100">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-brand-primary-container opacity-40 rounded-full blur-3xl" />
                        
                        <div className="relative z-10 flex flex-col gap-6">
                            <h2 className="text-2xl md:text-3xl font-black text-zinc-900 leading-tight font-heading">
                                {currentStep.title}
                            </h2>
                            
                            <div 
                                className="text-base text-zinc-700 font-medium leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: currentStep.content }}
                            />
                        </div>
                    </section>

                    {/* Tips Section (if available) */}
                    {currentStep.tips && (
                        <div className="relative bg-brand-secondary-container/30 rounded-lg p-6 overflow-hidden border border-brand-secondary-container/50">
                            <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#C6FF00]" />
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                                    <span className="material-symbols-outlined fill-icon text-[#C6FF00]">lightbulb</span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-zinc-900 mb-2 font-heading">জরুরি টিপস</h3>
                                    <p 
                                        className="text-sm font-medium text-zinc-700 leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: currentStep.tips }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer Action */}
                    <div className="pt-6 pb-12">
                        <button 
                            onClick={nextStep}
                            className="w-full bg-[#C6FF00] text-black font-black text-lg py-5 rounded-xl shadow-[0_10px_30px_rgba(198,255,0,0.3)] hover:bg-[#4C6400] hover:text-[#C6FF00] hover:shadow-[0_15px_40px_rgba(198,255,0,0.5)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                        >
                            {currentStepIndex < data.steps.length - 1 ? 'পরবর্তী ধাপ' : 'প্রস্তুতি শেষ করুন'}
                            <span className="material-symbols-outlined">
                                {currentStepIndex < data.steps.length - 1 ? 'arrow_forward' : 'done_all'}
                            </span>
                        </button>
                    </div>
                </main>
            </div>
        </Layout>
    );
};

export default InterviewGuide;
