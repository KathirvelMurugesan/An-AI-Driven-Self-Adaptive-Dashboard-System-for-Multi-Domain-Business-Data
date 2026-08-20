
import React, { useState, useEffect, useRef } from 'react';
import { 
    MessageSquare, 
    Send, 
    X, 
    Minimize2, 
    Maximize2, 
    Sparkles, 
    Bot, 
    User,
    Loader2,
    BarChart2,
    RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import aiChatService from '../services/aiChatService';

const AIChatBot = ({ context = null, chartData = null }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);

    const contextLabel = context
        ? { sales: 'Sales', inventory: 'Inventory', finance: 'Finance', customer: 'Customer Insights' }[context] || context
        : null;

    const welcomeText = contextLabel
        ? `Hello! I'm KK, your AI assistant. I have access to your live **${contextLabel}** dashboard data. Ask me anything — stock levels, revenue, top products, trends, and more!`
        : "Hello! I'm KK, your AI assistant. How can I help you analyze your business data today?";

    const [messages, setMessages] = useState([
        { 
            id: 1, 
            type: 'bot', 
            text: welcomeText,
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isAiOnline, setIsAiOnline] = useState(true);
    
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const checkAiStatus = async () => {
            const health = await aiChatService.checkHealth();
            setIsAiOnline(health.status === 'available');
        };
        checkAiStatus();
    }, []);

    const handleSend = async (e) => {
        if (e) e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await aiChatService.chat(input, context, chartData);
            
            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                text: response,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            const errorMessage = {
                id: Date.now() + 1,
                type: 'bot',
                text: `I'm having some trouble connecting to my brain (Ollama). ${error.message}`,
                isError: true,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const toggleChat = () => {
        setIsOpen(!isOpen);
        if (isMinimized) setIsMinimized(false);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] font-sans">
            {/* Toggle Button */}
            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleChat}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl flex items-center justify-center relative group overflow-hidden"
                >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Bot size={28} className="relative z-10" />
                    {isAiOnline && (
                        <span className="absolute top-4 right-4 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0e17] animate-pulse"></span>
                    )}
                </motion.button>
            )}

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ 
                            opacity: 1, 
                            y: 0, 
                            scale: 1,
                            height: isMinimized ? '80px' : '600px'
                        }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="w-[400px] bg-[#111827]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-b border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                                    <Sparkles size={20} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm">KK AI Assistant</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className={`w-1.5 h-1.5 rounded-full ${isAiOnline ? 'bg-emerald-500' : 'bg-gray-500'}`}></div>
                                        <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                                            {isAiOnline ? 'Online' : 'Offline Mode'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors"
                                >
                                    {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                                </button>
                                <button 
                                    onClick={toggleChat}
                                    className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scroll">
                                    {messages.map((msg) => (
                                        <div 
                                            key={msg.id} 
                                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`flex gap-3 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                                                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                                                    msg.type === 'user' ? 'bg-indigo-600/20' : 'bg-purple-600/20'
                                                }`}>
                                                    {msg.type === 'user' ? <User size={16} className="text-indigo-400" /> : <Bot size={16} className="text-purple-400" />}
                                                </div>
                                                <div className={`p-3 rounded-2xl text-sm ${
                                                    msg.type === 'user' 
                                                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                                                        : msg.isError 
                                                            ? 'bg-red-500/10 border border-red-500/20 text-red-300 rounded-tl-none'
                                                            : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                                                }`}>
                                                    {msg.text}
                                                    <div className={`text-[10px] mt-1 opacity-50 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {loading && (
                                        <div className="flex justify-start">
                                            <div className="flex gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-purple-600/20 flex items-center justify-center">
                                                    <Loader2 size={16} className="text-purple-400 animate-spin" />
                                                </div>
                                                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex gap-1">
                                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input */}
                                <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-white/5">
                                    <div className="relative flex items-center">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            placeholder={context ? `Ask about ${context}...` : "Ask me anything..."}
                                            className="w-full bg-[#1f2937] border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
                                        />
                                        <button 
                                            type="submit"
                                            disabled={!input.trim() || loading}
                                            className="absolute right-2 p-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:grayscale"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-center gap-4 mt-3">
                                        <button 
                                            type="button"
                                            onClick={() => setInput("What's my total revenue?")}
                                            className="text-[10px] text-gray-500 hover:text-indigo-400 flex items-center gap-1 transition-colors"
                                        >
                                            <BarChart2 size={12} /> Revenue
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={() => setInput("Any inventory alerts?")}
                                            className="text-[10px] text-gray-500 hover:text-indigo-400 flex items-center gap-1 transition-colors"
                                        >
                                            <RefreshCw size={12} /> Inventory
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AIChatBot;
