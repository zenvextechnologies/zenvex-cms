import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import Layout from './Layout';

const QuizQuestion = () => {
    // We can't use useParams() from react-router-dom, we use Inertia's usePage if needed,
    // but since this is embedded, we'll just mock the ID for now.
    const id = 1; 
    
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [quizData, setQuizData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Use hardcoded mock data since API is not available
        const mockQuizData = {
            id: id,
            title: 'ফিশিং এর মূল কথা',
            question: {
                text: 'সম্ভাব্য নিয়োগকর্তাকে ইমেল শুরু করার জন্য নিচের কোনটি সবচেয়ে পেশাদার উপায়?',
                options: [
                    { id: 'A', text: 'হে সেখানে,' },
                    { id: 'B', text: 'প্রিয় হায়ারিং ম্যানেজার,' },
                    { id: 'C', text: 'যিনি এটি দেখছেন,' },
                    { id: 'D', text: 'কি খবর,' },
                ],
                correct_option: 'B'
            }
        };

        setTimeout(() => {
            setQuizData(mockQuizData);
            setLoading(false);
        }, 300);
    }, [id]);

    const isSelected = (optionId) => selectedAnswer === optionId;

    if (loading) {
        return (
            <Layout topBar={null}>
                <div className="flex items-center justify-center h-screen">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#C6FF00]"></div>
                </div>
            </Layout>
        );
    }

    if (!quizData) {
        return (
            <Layout topBar={null}>
                <div className="flex items-center justify-center h-screen">
                    <p className="text-zinc-500">Quiz not found.</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout topBar={null}>
            {/* The Layout component has a padding top, so we will use absolute positioning for backgrounds to stretch fully */}
            <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none md:hidden">
                {/* Decorative Asymmetric Background Elements */}
                <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-brand-secondary-container opacity-40 blur-[100px] rounded-full" />
                <div className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] bg-brand-primary-container opacity-20 blur-[120px] rounded-[40%_60%_70%_30%/40%_50%_60%_50%]" />
            </div>

            <div className="flex flex-col min-h-[calc(100vh-12rem)] w-full">
                {/* Contextual Top Header */}
                <div className="flex flex-col gap-6 w-full mb-10 pt-4 px-2">
                    <div className="flex justify-between items-center w-full">
                        <button 
                            onClick={() => router.visit('/quizzes')}
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-brand-surface-container-lowest text-brand-on-surface shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:scale-95 transition-transform"
                            aria-label="Close"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                        <div className="flex items-center gap-2 bg-brand-surface-container-highest px-4 py-2 rounded-full">
                            <span className="material-symbols-outlined fill-icon text-brand-error-container text-lg">local_fire_department</span>
                            <span className="font-heading font-bold text-sm tracking-widest text-brand-on-surface uppercase">
                                স্ট্রিক: 4
                            </span>
                        </div>
                    </div>
                    
                    {/* Progress Section */}
                    <div className="flex flex-col gap-2 w-full px-2">
                        <div className="flex justify-between items-end">
                            <h2 className="font-heading font-extrabold text-3xl text-brand-on-surface">প্রশ্ন ৪</h2>
                            <span className="font-body font-bold text-brand-on-surface-variant text-sm">4 / 10</span>
                        </div>
                        <div className="w-full h-3 bg-brand-surface-container-highest rounded-full overflow-hidden mt-1">
                            <div className="h-full bg-brand-primary-container w-[40%] rounded-full shadow-[0_0_10px_#C5FE00]" />
                        </div>
                    </div>
                </div>

                {/* Question Container */}
                <div className="flex-1 flex flex-col w-full relative px-2">
                    {/* The Question */}
                    <div className="mb-10 relative">
                        <span className="absolute -top-10 -left-4 text-9xl font-heading font-black text-brand-surface-container-highest opacity-50 select-none -z-10">
                            "
                        </span>
                        <h1 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight text-brand-on-surface">
                            {quizData.question.text}
                        </h1>
                    </div>

                    {/* Options Form */}
                    <div className="flex flex-col gap-4 w-full mb-12">
                        {quizData.question.options.map((option) => (
                            <label 
                                key={option.id}
                                onClick={() => setSelectedAnswer(option.id)}
                                className={`
                                    group relative flex items-center p-6 cursor-pointer rounded-lg transition-all duration-300
                                    ${isSelected(option.id) 
                                        ? 'bg-brand-primary-container scale-[1.02] shadow-[0_15px_40px_rgba(197,254,0,0.25)]' 
                                        : 'bg-brand-surface-container-lowest scale-100 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:bg-brand-surface-container-low hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]'
                                    }
                                `}
                            >
                                {isSelected(option.id) && (
                                    <div className="absolute inset-0 rounded-lg outline outline-2 outline-brand-primary-container outline-offset-2 opacity-50" />
                                )}
                                <div className={`
                                    w-8 h-8 rounded-full flex items-center justify-center mr-5 font-heading transition-colors duration-300
                                    ${isSelected(option.id)
                                        ? 'bg-brand-surface-container-lowest font-black text-brand-primary-dim shadow-sm'
                                        : 'bg-brand-surface-container-high font-bold text-brand-on-surface-variant group-hover:bg-brand-primary-container group-hover:text-brand-on-primary-container'
                                    }
                                `}>
                                    {option.id}
                                </div>
                                <span className={`
                                    font-body text-lg
                                    ${isSelected(option.id) ? 'font-extrabold text-brand-on-primary-container' : 'font-semibold text-brand-on-surface'}
                                `}>
                                    {option.text}
                                </span>
                                {isSelected(option.id) && (
                                    <span className="material-symbols-outlined fill-icon ml-auto text-brand-primary-dim">
                                        check_circle
                                    </span>
                                )}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Bottom Fixed Action Bar */}
                <footer className="mt-auto pt-4 pb-6 w-full relative z-20 px-2">
                    <button 
                        onClick={() => router.visit('/quizzes')}
                        className="w-full py-7 px-8 rounded-xl bg-gradient-to-r from-brand-primary-container to-[#B9EF00] text-brand-on-primary-container font-heading font-extrabold text-xl tracking-tight shadow-[0_10px_30px_rgba(197,254,0,0.3)] hover:scale-[0.98] transition-transform duration-200"
                    >
                        উত্তর যাচাই করুন
                    </button>
                </footer>
            </div>
        </Layout>
    );
};

export default QuizQuestion;
