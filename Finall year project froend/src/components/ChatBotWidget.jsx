import React, { useState } from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';
import AIChatBot from './AIChatBot';

const ChatBotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-[9998]">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="relative group w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 border border-white/20"
                >
                    <div className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-20 group-hover:opacity-40"></div>
                    <MessageSquare size={24} className={`${isOpen ? 'hidden' : 'block'}`} />
                    <Sparkles size={24} className={`${isOpen ? 'block' : 'hidden'} animate-pulse`} />
                    
                    {/* Tooltip */}
                    <div className="absolute right-full mr-4 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10 shadow-xl">
                        Chat with KK AI
                    </div>
                </button>
            </div>

            <AIChatBot isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
};

export default ChatBotWidget;
