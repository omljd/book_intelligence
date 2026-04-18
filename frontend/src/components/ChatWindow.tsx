"use client";

import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ChatWindow = () => {
    const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string, sources?: string[]}[]>([
        { role: 'ai', text: 'Hello! I am your AI Librarian. Ask me anything about the books in our database.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setLoading(true);

        try {
            const res = await axios.post('http://localhost:8000/api/query/', { question: userMsg });
            setMessages(prev => [...prev, { 
                role: 'ai', 
                text: res.data.answer, 
                sources: res.data.sources 
            }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I encountered an error. Is the backend running?' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px] glass rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-xl">
                        <Bot className="text-white w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold">AI Librarian</h3>
                        <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
                <AnimatePresence initial={false}>
                    {messages.map((m, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`p-2 rounded-lg ${m.role === 'user' ? 'bg-zinc-100 dark:bg-zinc-800' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
                                    {m.role === 'user' ? <User size={18} /> : <Sparkles size={18} className="text-blue-500" />}
                                </div>
                                <div className={`p-4 rounded-2xl ${m.role === 'user' ? 'bg-blue-600 text-white' : 'glass'}`}>
                                    <p className="text-sm leading-relaxed">{m.text}</p>
                                    {m.sources && m.sources.length > 0 && (
                                        <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Sources</p>
                                            <div className="flex flex-wrap gap-1">
                                                {m.sources.map((s, si) => (
                                                    <span key={si} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded text-[10px]">{s}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="glass p-4 rounded-2xl flex gap-2">
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="p-6 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md">
                <div className="relative flex items-center">
                    <input 
                        type="text" 
                        placeholder="Ask me about a book or genre..."
                        className="w-full pl-6 pr-14 py-4 bg-white dark:bg-zinc-800 border-none rounded-2xl shadow-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button 
                        onClick={handleSend}
                        className="absolute right-2 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
