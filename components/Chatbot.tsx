import React, { useState, useRef, useEffect } from 'react';
import type { Chat } from '@google/genai';
import type { ChatMessage } from '../types';
import { createChatSession } from '../services/geminiService';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

const Chatbot: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatSession = useRef<Chat | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initialize the chat session when the component mounts
        chatSession.current = createChatSession();
        setMessages([{
            text: "Hello! I'm Nidhi, your AI companion. How can I help you today?",
            sender: 'bot'
        }]);
    }, []);

    useEffect(() => {
        // Auto-scroll to the bottom when new messages are added
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || !chatSession.current) return;

        const userMessage: ChatMessage = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await chatSession.current.sendMessage({ message: input });
            const botMessage: ChatMessage = { text: response.text, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: ChatMessage = { text: "Sorry, I'm having trouble connecting right now.", sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white p-4 rounded-2xl shadow-lg shadow-slate-200/50 flex flex-col h-[32rem]">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">AI Companion</h3>
            <div ref={chatContainerRef} className="flex-grow overflow-y-auto space-y-4 p-2">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl shadow-sm ${msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                         <div className="bg-slate-100 text-slate-800 px-4 py-2 rounded-xl inline-flex">
                            <div className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-1 h-1 ml-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-1 h-1 ml-1 bg-slate-500 rounded-full animate-bounce"></div>
                         </div>
                    </div>
                )}
            </div>
            <div className="mt-4 flex gap-2 border-t pt-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                    placeholder="Ask Nidhi anything..."
                    className="flex-grow border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSendMessage}
                    disabled={isLoading}
                    className="bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 disabled:bg-slate-400 flex items-center justify-center w-12 h-12 flex-shrink-0 transition-colors"
                    aria-label="Send message"
                >
                   {isLoading ? <LoadingSpinner className="h-5 w-5" /> : <PaperAirplaneIcon className="h-5 w-5" />}
                </button>
            </div>
        </div>
    );
};

export default Chatbot;