"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import BookCard from '@/components/BookCard';
import ChatWindow from '@/components/ChatWindow';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Info, ExternalLink, Heart, Bookmark } from 'lucide-react';
import axios from 'axios';

export default function Home() {
    const [books, setBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchBooks();
    }, []);

    const filteredBooks = filter === 'all' 
        ? books 
        : books.filter((b: any) => b.genre && b.genre !== 'Unknown');

    const fetchBooks = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/books/');
            setBooks(res.data);
        } catch (err) {
            console.error("Failed to fetch books", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8 pt-28">
            <Navbar />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Book Listing */}
                <div className="lg:col-span-8 space-y-8">
                    <header className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-gradient">Libris Intelligence</h1>
                            <p className="text-zinc-500 mt-2 font-medium">Explore AI-indexed book collections and insights.</p>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 p-1 glass rounded-xl">
                            <button 
                                onClick={() => setFilter('all')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'all' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'}`}
                            >
                                All Books
                            </button>
                            <button 
                                onClick={() => setFilter('genre')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'genre' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'}`}
                            >
                                By Genre
                            </button>
                        </div>
                    </header>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-64 glass animate-pulse rounded-3xl" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredBooks.map((book: any) => (
                                <BookCard 
                                    key={book.id} 
                                    book={book} 
                                    onClick={() => setSelectedBook(book)} 
                                />
                            ))}
                            {filteredBooks.length === 0 && (
                                <div className="col-span-2 text-center py-20 glass rounded-3xl">
                                    <Info className="mx-auto mb-4 text-zinc-400" size={40} />
                                    <h3 className="text-xl font-bold">No books found</h3>
                                    <p className="text-zinc-500">
                                        {filter === 'all' 
                                            ? 'The library is currently empty. Start the scraper to see content!' 
                                            : 'No books matching this category were found.'}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* AI Assistant Sidebar */}
                <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
                    <ChatWindow />
                    
                    <div className="mt-8 glass p-6 rounded-3xl">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="text-blue-500" size={20} />
                            <h3 className="font-bold">System Status</h3>
                        </div>
                        <div className="space-y-3">
                            <StatusItem label="Vector Database" status="Ready" />
                            <StatusItem label="RAG Engine" status="Optimized" />
                            <StatusItem label="Scraper Workflow" status="Standby" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Book Detail Modal */}
            <AnimatePresence>
                {selectedBook && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={() => setSelectedBook(null)}
                        />
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-4xl max-h-[90vh] glass rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row"
                        >
                            <button 
                                onClick={() => setSelectedBook(null)}
                                className="absolute top-6 right-6 p-2 glass hover:bg-red-500 hover:text-white rounded-full transition-all z-10"
                            >
                                <X size={20} />
                            </button>

                            <div className="w-full md:w-1/3 bg-blue-600 p-8 flex flex-col justify-between text-white overflow-y-auto">
                                <div>
                                    <div className="w-16 h-1 bg-white/30 rounded-full mb-8" />
                                    <h2 className="text-3xl font-black leading-tight mb-4">{selectedBook.title}</h2>
                                    <p className="opacity-80 font-medium mb-6">by {selectedBook.author}</p>
                                    
                                    <div className="space-y-6">
                                        <DetailStat label="Audience Sentiment" value={selectedBook.sentiment || 'Analyzing...'} />
                                        <DetailStat label="AI Classification" value={selectedBook.genre || 'General'} />
                                        <DetailStat label="Critic Rating" value={selectedBook.rating} />
                                    </div>
                                </div>
                                
                                <div className="mt-12 flex gap-4">
                                    <button className="flex-1 py-4 bg-white text-blue-600 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2">
                                        <Bookmark size={16} /> Save
                                    </button>
                                    <button className="p-4 bg-blue-500 text-white rounded-2xl font-bold shadow-xl border border-blue-400/50">
                                        <Heart size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className="w-full md:w-2/3 p-8 md:p-12 overflow-y-auto bg-white/30 dark:bg-black/30">
                                <div className="mb-10">
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-4">Deep Insight Summary</h4>
                                    <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 italic">
                                        "{selectedBook.summary || 'Summary is being generated by our AI models...'}"
                                    </p>
                                </div>

                                <div className="mb-10">
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-4">Full Description</h4>
                                    <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                                        {selectedBook.description}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-4">AI Recommendations</h4>
                                    <p className="text-sm text-zinc-500 mb-6">{selectedBook.recommendations || 'Checking similar nodes in vector space...'}</p>
                                    
                                    <a 
                                        href={selectedBook.book_url} 
                                        target="_blank" 
                                        className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:gap-4 transition-all"
                                    >
                                        VIEW ORIGINAL SOURCE <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}

const StatusItem = ({ label, status }: { label: string, status: string }) => (
    <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-500">{label}</span>
        <span className="px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-black rounded uppercase tracking-tighter shadow-sm border border-green-500/20">{status}</span>
    </div>
);

const DetailStat = ({ label, value }: { label: string, value: string }) => (
    <div>
        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">{label}</p>
        <p className="font-bold text-sm tracking-tight">{value}</p>
    </div>
);
