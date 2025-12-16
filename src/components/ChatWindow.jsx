import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Image as ImageIcon, Video, MoreVertical, Phone, Video as VideoIcon } from 'lucide-react';
import { Button, Input, cn } from './ui';
import { format } from 'date-fns';

export function ChatWindow({
    messages,
    currentUser,
    chatPartner,
    onSend,
    readOnly = false,
    isMonitor = false,
    headerActions
}) {
    const [inputText, setInputText] = useState('');
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        onSend(inputText, 'text');
        setInputText('');
    };

    return (
        <div className="flex flex-col h-full bg-surface/50 backdrop-blur-xl rounded-2xl border border-white/5 overflow-hidden shadow-2xl relative">

            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-black/20 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src={chatPartner?.avatar || "https://i.pravatar.cc/150"}
                            alt={chatPartner?.name}
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-black" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">{chatPartner?.name || "Unknown"}</h3>
                        <p className="text-xs text-zinc-400">
                            {isMonitor ? "Simulated Client (Live)" : "Online"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-zinc-400">
                    {headerActions}
                    {!isMonitor && (
                        <>
                            <Button variant="ghost" className="p-2"><Phone size={20} /></Button>
                            <Button variant="ghost" className="p-2"><VideoIcon size={20} /></Button>
                        </>
                    )}
                    <Button variant="ghost" className="p-2"><MoreVertical size={20} /></Button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 relative" ref={scrollRef}>
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none" />

                {messages.length === 0 && (
                    <div className="flex h-full items-center justify-center text-zinc-500 text-sm">
                        No messages yet. Start the conversation.
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg) => {
                        const isMe = msg.senderId === currentUser.id;
                        // In monitor mode, we want to distinguish properly. 
                        // If Monitor is viewing, "Me" (Admin) isn't the sender usually. 
                        // But we can check senderId vs 'client' or 'assistant'.

                        // Logic hack for visuals:
                        // If isMonitor: client is Left (Gray), assistant is Right (Blue) ?
                        // NO, usually Assistant is "Me" (Right) effectively.
                        // Let's rely on passed prop or simple logic.
                        // Standard: CurrentUser always Right. 

                        return (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.2 }}
                                className={cn(
                                    "flex w-full mb-2",
                                    isMe ? "justify-end" : "justify-start"
                                )}
                            >
                                <div className={cn(
                                    "max-w-[70%] p-3 rounded-2xl text-sm relative group",
                                    isMe
                                        ? "bg-primary text-white rounded-tr-none shadow-lg shadow-primary/10"
                                        : "bg-zinc-800 text-zinc-100 rounded-tl-none border border-white/5"
                                )}>
                                    {/* Sender Name in Monitor Mode */}
                                    {isMonitor && (
                                        <p className="text-[10px] opacity-50 mb-1 font-bold">
                                            {msg.senderName}
                                        </p>
                                    )}

                                    {msg.type === 'image' && (
                                        <img src={msg.attachmentUrl} alt="attachment" className="rounded-lg mb-2 max-h-48 object-cover" />
                                    )}

                                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                                    <div className={cn(
                                        "text-[10px] opacity-50 mt-1 flex items-center gap-1",
                                        isMe ? "justify-end" : "justify-start"
                                    )}>
                                        {format(new Date(msg.timestamp), 'h:mm a')}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            {!readOnly && (
                <div className="p-4 bg-black/20 backdrop-blur-md border-t border-white/5">
                    {isMonitor && (
                        <div className="text-xs text-amber-400 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                            Intervention Mode: You are sending as {currentUser.name} (Client)
                        </div>
                    )}

                    <form onSubmit={handleSend} className="flex items-center gap-3">
                        <Button type="button" variant="ghost" className="text-zinc-400 hover:text-white">
                            <ImageIcon size={20} />
                        </Button>
                        <Button type="button" variant="ghost" className="text-zinc-400 hover:text-white">
                            <Video size={20} />
                        </Button>

                        <Input
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={isMonitor ? "Inject message as Client..." : "Type a message..."}
                            className="flex-1 bg-white/5 border-white/10 focus:bg-white/10 transition-colors"
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            className="rounded-full w-10 h-10 p-0 flex items-center justify-center shrink-0"
                            disabled={!inputText.trim()}
                        >
                            <Send size={18} />
                        </Button>
                    </form>
                </div>
            )}
        </div>
    );
}
