import React, { useState, useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';
import Layout from './Layout';

const QuizQuestion = ({ id }) => {
    const { subscriber } = usePage().props;
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(true);
    const [score, setScore] = useState(0);
    const [statsUpdated, setStatsUpdated] = useState(false);

    const toBn = (num) => {
        const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return String(num || 0).replace(/[0-9]/g, (w) => bnDigits[w]);
    };

    useEffect(() => {
        const type = id === 'daily' ? 'type=daily' : `category=${encodeURIComponent(id)}`;
        axios.get(`/api/quizzes/questions?${type}`)
            .then(res => {
                setQuestions(res.data.questions || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load questions", err);
                setLoading(false);
            });
    }, [id]);

    const handleNext = () => {
        if (!showResult) {
            // Confirming answer
            setShowResult(true);
            const currentQ = questions[currentIndex];
            const isCorrect = currentQ.options.findIndex(o => o === selectedAnswer) === currentQ.correct_answer_index;
            
            let newScore = score;
            if (isCorrect) {
                newScore = score + 1;
                setScore(newScore);
            }

            // If it's the last question, we can pre-emptively prepare the stats update
            // but we'll wait for the next click to show the final screen.
        } else {
            // Moving to next question
            if (currentIndex === questions.length - 1 && !statsUpdated) {
                setStatsUpdated(true);
                // Use router.post for better CSRF and session handling
                router.post('/api/quizzes/complete', {
                    xp: score * 10
                }, {
                    preserveState: true,
                    preserveScroll: true,
                    onSuccess: () => {
                        console.log("Stats updated successfully via router");
                    },
                    onError: (errors) => {
                        console.error("Failed to update stats via router", errors);
                    }
                });
            }

            setShowResult(false);
            setSelectedAnswer(null);
            setCurrentIndex(i => i + 1);
        }
    };

    // Remove the old useEffect for stats update as we now do it in handleNext

    if (loading) {
        return (
            <Layout topBar={null}>
                <div className="flex items-center justify-center h-screen">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#C6FF00]"></div>
                </div>
            </Layout>
        );
    }

    if (questions.length === 0) {
        return (
            <Layout topBar={null}>
                <div className="flex items-center justify-center h-screen">
                    <p className="text-zinc-500">কোনো প্রশ্ন পাওয়া যায়নি।</p>
                </div>
            </Layout>
        );
    }

    if (currentIndex >= questions.length) {
        return (
            <Layout topBar={null}>
                <div className="flex flex-col items-center justify-center h-screen px-4 text-center">
                    <div className="w-24 h-24 bg-brand-primary-container rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-5xl text-[#C6FF00]">emoji_events</span>
                    </div>
                    <h2 className="text-3xl font-black text-zinc-900 mb-2 font-heading">কুইজ সম্পন্ন!</h2>
                    <p className="text-lg text-zinc-600 font-medium mb-8">
                        আপনি {toBn(questions.length)} টির মধ্যে {toBn(score)} টি সঠিক উত্তর দিয়েছেন।
                    </p>
                    <button 
                        onClick={() => router.visit('/quizzes')}
                        className="bg-zinc-900 text-white font-black py-4 px-8 rounded-xl shadow-lg hover:bg-zinc-800 transition-colors"
                    >
                        ফিরে যান
                    </button>
                </div>
            </Layout>
        );
    }

    const currentQuestion = questions[currentIndex];
    const isSelected = (option) => selectedAnswer === option;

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
                                স্ট্রিক: {toBn(subscriber?.streak || 0)}
                            </span>
                        </div>
                    </div>
                    
                    {/* Progress Section */}
                    <div className="flex flex-col gap-2 w-full px-2">
                        <div className="flex justify-between items-end">
                            <h2 className="font-heading font-extrabold text-3xl text-brand-on-surface">প্রশ্ন {toBn(currentIndex + 1)}</h2>
                            <span className="font-body font-bold text-brand-on-surface-variant text-sm">{toBn(currentIndex + 1)} / {toBn(questions.length)}</span>
                        </div>
                        <div className="w-full h-3 bg-brand-surface-container-highest rounded-full overflow-hidden mt-1">
                            <div 
                                className="h-full bg-brand-primary-container rounded-full shadow-[0_0_10px_#C5FE00] transition-all duration-500" 
                                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                            />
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
                            {currentQuestion.question}
                        </h1>
                    </div>

                    {/* Options Form */}
                    <div className="flex flex-col gap-4 w-full mb-12">
                        {currentQuestion.options.map((option, idx) => {
                            const isCorrect = idx === currentQuestion.correct_answer_index;
                            const isChosen = isSelected(option);
                            
                            let optionClass = '';
                            if (!showResult) {
                                optionClass = isChosen 
                                    ? 'bg-brand-primary-container scale-[1.02] shadow-[0_15px_40px_rgba(197,254,0,0.25)]'
                                    : 'bg-brand-surface-container-lowest scale-100 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:bg-brand-surface-container-low hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] cursor-pointer';
                            } else {
                                if (isCorrect) {
                                    optionClass = 'bg-green-100 border-2 border-green-500 scale-[1.02]';
                                } else if (isChosen && !isCorrect) {
                                    optionClass = 'bg-red-100 border-2 border-red-500 opacity-80';
                                } else {
                                    optionClass = 'bg-brand-surface-container-lowest opacity-50';
                                }
                            }

                            return (
                                <label 
                                    key={idx}
                                    onClick={() => !showResult && setSelectedAnswer(option)}
                                    className={`
                                        group relative flex items-center p-6 rounded-lg transition-all duration-300
                                        ${optionClass}
                                    `}
                                >
                                    {isChosen && !showResult && (
                                        <div className="absolute inset-0 rounded-lg outline outline-2 outline-brand-primary-container outline-offset-2 opacity-50" />
                                    )}
                                    <div className={`
                                        w-8 h-8 rounded-full flex items-center justify-center mr-5 font-heading transition-colors duration-300
                                        ${isChosen && !showResult
                                            ? 'bg-brand-surface-container-lowest font-black text-brand-primary-dim shadow-sm'
                                            : showResult && isCorrect 
                                                ? 'bg-green-500 text-white'
                                                : showResult && isChosen && !isCorrect
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-brand-surface-container-high font-bold text-brand-on-surface-variant group-hover:bg-brand-primary-container group-hover:text-brand-on-primary-container'
                                        }
                                    `}>
                                        {String.fromCharCode(65 + idx)}
                                    </div>
                                    <span className={`
                                        font-body text-lg
                                        ${isChosen && !showResult ? 'font-extrabold text-brand-on-primary-container' : 'font-semibold text-brand-on-surface'}
                                        ${showResult && isCorrect ? 'text-green-800' : ''}
                                        ${showResult && isChosen && !isCorrect ? 'text-red-800' : ''}
                                    `}>
                                        {option}
                                    </span>
                                    {isChosen && !showResult && (
                                        <span className="material-symbols-outlined fill-icon ml-auto text-brand-primary-dim">
                                            check_circle
                                        </span>
                                    )}
                                    {showResult && isCorrect && (
                                        <span className="material-symbols-outlined fill-icon ml-auto text-green-500">
                                            check_circle
                                        </span>
                                    )}
                                    {showResult && isChosen && !isCorrect && (
                                        <span className="material-symbols-outlined fill-icon ml-auto text-red-500">
                                            cancel
                                        </span>
                                    )}
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Fixed Action Bar */}
                <footer className="mt-auto pt-4 pb-6 w-full relative z-20 px-2">
                    <button 
                        onClick={handleNext}
                        disabled={!selectedAnswer && !showResult}
                        className={`w-full py-7 px-8 rounded-xl font-heading font-extrabold text-xl tracking-tight transition-transform duration-200
                            ${!selectedAnswer && !showResult 
                                ? 'bg-brand-surface-container-high text-brand-on-surface-variant cursor-not-allowed opacity-50' 
                                : showResult 
                                    ? 'bg-brand-secondary text-brand-on-secondary shadow-lg hover:scale-[0.98]'
                                    : 'bg-gradient-to-r from-brand-primary-container to-[#B9EF00] text-brand-on-primary-container shadow-[0_10px_30px_rgba(197,254,0,0.3)] hover:scale-[0.98]'
                            }
                        `}
                    >
                        {showResult ? 'পরবর্তী প্রশ্ন' : 'উত্তর যাচাই করুন'}
                    </button>
                </footer>
            </div>
        </Layout>
    );
};

export default QuizQuestion;
