import React, { useState, useEffect, useRef } from 'react';
import KrishiLayout from './KrishiLayout';
import { Head, usePage } from '@inertiajs/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const VoiceQA = () => {
    const { settings } = usePage().props;
    const aiConfig = settings.ai || {};
    
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'নমস্কার! আমি কৃষিসাথী এআই। আপনার ফসলের যেকোনো সমস্যায় আমাকে জিজ্ঞাসা করতে পারেন।' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = { role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        // Get settings from shared props
        const apiUrl = aiConfig.api_url || 'https://api.longcat.chat/openai/v1/chat/completions';
        const apiKey = aiConfig.api_key || 'ak_2uG3XM4WA50z33g2zs8c82Qx1EX0o';
        const modelName = aiConfig.model_name || 'LongCat-Flash-Chat';

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: modelName,
                    messages: [...messages, userMessage],
                    stream: false
                })
            });

            const data = await response.json();
            const aiResponse = data.choices[0].message.content;
            
            setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
        } catch (error) {
            console.error('AI Error:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'দুঃখিত, এআই সার্ভারের সাথে সংযোগ করা সম্ভব হচ্ছে না। অনুগ্রহ করে সেটিংস চেক করুন।' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KrishiLayout>
            <Head title="KrishiShathi - এআই চ্যাট" />

            <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto w-full">
                
                {/* Chat Header */}
                <div className="flex items-center gap-4 mb-6 px-2">
                    <div className="w-10 h-10 rounded-xl bg-[#CCFF00]/10 flex items-center justify-center border border-[#CCFF00]/20">
                        <span className="material-symbols-outlined text-[#CCFF00]">smart_toy</span>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white uppercase tracking-tight">এআই সহায়তা</h2>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse shadow-[0_0_8px_#CCFF00]" />
                            <span className="text-[10px] text-white/40 uppercase font-black tracking-widest">অনলাইন</span>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto space-y-6 pb-6 pr-2 scrollbar-hide">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} w-full animate-in fade-in slide-in-from-bottom-2`}>
                            <div 
                                className={`rounded-3xl p-5 max-w-[85%] border border-white/10 ${
                                    msg.role === 'user' 
                                    ? 'rounded-tr-sm' 
                                    : 'rounded-tl-sm border-l-2'
                                }`} 
                                style={{ 
                                    background: msg.role === 'user' ? 'rgba(255,255,255,0.05)' : '#1c1b1b',
                                    borderLeftColor: msg.role === 'assistant' ? '#CCFF00' : 'transparent'
                                }}
                            >
                                {msg.role === 'assistant' && (
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-sm text-[#CCFF00]">robot_2</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[#CCFF00]">কৃষিসাথী এআই</span>
                                    </div>
                                )}
                                
                                <div className={`text-base text-white leading-relaxed prose prose-invert max-w-none 
                                    prose-headings:text-[#CCFF00] prose-headings:font-bold prose-headings:mb-2 prose-headings:mt-4
                                    prose-p:mb-2 prose-p:leading-relaxed
                                    prose-strong:text-[#CCFF00] prose-strong:font-bold
                                    prose-ul:list-disc prose-ul:ml-4 prose-ul:mb-4
                                    prose-li:mb-1
                                `}>
                                    {msg.role === 'assistant' ? (
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {msg.content}
                                        </ReactMarkdown>
                                    ) : (
                                        <p className="whitespace-pre-wrap">{msg.content}</p>
                                    )}
                                </div>
                                
                                {msg.role === 'assistant' && (
                                    <div className="mt-3 flex gap-2">
                                        <button className="px-3 py-1 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/40 flex items-center gap-1 hover:bg-white/5 transition-all">
                                            <span className="material-symbols-outlined text-[14px]">volume_up</span> শুনুন
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start w-full animate-pulse">
                            <div className="rounded-3xl rounded-tl-sm p-5 border border-white/10 border-l-2 bg-[#1c1b1b]" style={{ borderLeftColor: '#CCFF00' }}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="material-symbols-outlined text-sm text-[#CCFF00]">robot_2</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#CCFF00]">কৃষিসাথী এআই</span>
                                </div>
                                <div className="flex gap-1.5">
                                    <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce" />
                                    <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="mt-4 relative group">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="আপনার প্রশ্ন লিখুন..."
                        className="w-full bg-[#0D0D0D] border border-white/10 rounded-[2rem] px-8 py-6 pr-20 text-white placeholder:text-white/20 focus:border-[#CCFF00] focus:ring-0 transition-all outline-none shadow-2xl"
                        disabled={isLoading}
                    />
                    <button 
                        type="submit"
                        disabled={isLoading || !inputValue.trim()}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#CCFF00] rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:scale-110 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all"
                    >
                        <span className="material-symbols-outlined font-black">send</span>
                    </button>
                </form>
            </div>
        </KrishiLayout>
    );
};

export default VoiceQA;
