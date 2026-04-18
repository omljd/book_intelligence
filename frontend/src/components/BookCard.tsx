"use client";

import React from 'react';
import { Star, ArrowRight, Book } from 'lucide-react';
import { motion } from 'framer-motion';

interface BookProps {
    book: {
        id: number;
        title: string;
        author: string;
        rating: string;
        genre: string;
        summary: string;
        book_url: string;
    }
    onClick: (id: number) => void;
}

const BookCard = ({ book, onClick }: BookProps) => {
    return (
        <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative flex flex-col p-6 glass rounded-3xl overflow-hidden cursor-pointer h-full"
            onClick={() => onClick(book.id)}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-50 dark:bg-zinc-800 rounded-2xl">
                    <Book className="text-blue-600 w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <Star size={14} className="text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400">{book.rating}</span>
                </div>
            </div>

            <h3 className="text-lg font-bold line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">{book.title}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">{book.author || 'Unknown Author'}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    {book.genre || 'General'}
                </span>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-6 flex-grow">
                {book.summary || 'AI Analysis in progress...'}
            </p>

            <div className="flex items-center gap-2 text-blue-600 text-sm font-bold group-hover:gap-4 transition-all uppercase tracking-widest mt-auto">
                Explore Intelligence <ArrowRight size={16} />
            </div>
        </motion.div>
    );
};

export default BookCard;
