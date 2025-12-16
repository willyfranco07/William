import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { ChatWindow } from '../../components/ChatWindow';
import { Button, Card, Badge } from '../../components/ui';
import { ArrowLeft, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';

export default function Monitor() {
    const { sessionId } = useParams();
    const navigate = useNavigate();
    const { sessions, sendAsClient, endSession } = useStore();

    const session = sessions.find(s => s.id === sessionId);

    if (!session) {
        return <div className="p-8 text-white">Session not found</div>;
    }

    const handleSendMessage = (text, type = 'text') => {
        sendAsClient(sessionId, text);
    };

    const handleEndSession = () => {
        endSession(sessionId);
        navigate('/admin');
    };

    // Admin acts as "Client" in this view for the purpose of sending messages,
    // but "currentUser" prop for ChatWindow affects bubble alignment.
    // We want Admin's injected messages (Client) to align distinctively or as Partner?
    // Assistant (Target) sees Client messages on Left.
    // Admin (Monitor) sees: 
    //   - Assistant messages (Right or Left?)
    //   - Client messages (Right or Left?)
    // Usually, Monitor sees "Them vs Them". 
    // Let's standard: Assistant = Left (Gray), Client = Right (Color).
    // So we pretend currentUser is "Client". 
    // Assistant messages have senderId = assistantId.
    // Client messages have senderId = 'client'.
    // If we pass currentUser = { id: 'client' }, then Client messages are "Me" (Right).

    return (
        <div className="h-screen bg-background flex flex-col text-white font-sans overflow-hidden">
            {/* Top Bar */}
            <div className="h-16 border-b border-white/5 bg-surface/50 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-20">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={() => navigate('/admin')}>
                        <ArrowLeft size={20} />
                    </Button>
                    <div>
                        <h2 className="font-bold flex items-center gap-2">
                            Monitoring: {session.assistantName}
                            <Badge variant={session.status === 'active' ? 'success' : 'default'} className="uppercase text-[10px]">
                                {session.status}
                            </Badge>
                        </h2>
                        <p className="text-xs text-zinc-400">Scenario: {session.metadata.title}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="danger" onClick={handleEndSession}>End Simulation</Button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Scenario Sidebar */}
                <div className="w-80 bg-black/20 border-r border-white/5 p-6 overflow-y-auto hidden md:block">
                    <div className="mb-6">
                        <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-bold mb-4 flex items-center gap-2">
                            <BookOpen size={16} /> Context
                        </h3>
                        <Card className="bg-white/5 border-none">
                            <p className="text-sm text-zinc-300 leading-relaxed">
                                {session.metadata.context}
                            </p>
                        </Card>
                    </div>

                    <div className="mb-6">
                        <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-bold mb-4 flex items-center gap-2">
                            <AlertCircle size={16} /> Goals
                        </h3>
                        <ul className="text-sm text-zinc-400 space-y-2 list-disc pl-4">
                            <li>Test patience with angry tone</li>
                            <li>Check if they offer refund policy</li>
                            <li>Verify empathy statement</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-bold mb-4 flex items-center gap-2">
                            <CheckCircle size={16} /> Assessment
                        </h3>
                        <textarea
                            className="w-full h-32 bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-primary/50 outline-none resize-none"
                            placeholder="Private notes on performance..."
                        />
                    </div>
                </div>

                {/* Main Chat */}
                <div className="flex-1 p-6 relative">
                    <ChatWindow
                        messages={session.messages}
                        currentUser={{ id: 'client', name: 'Client (You)' }} // Admin acts as Client
                        chatPartner={{ name: session.assistantName, avatar: `https://i.pravatar.cc/150?u=${session.assistantId}` }}
                        onSend={handleSendMessage}
                        isMonitor={true}
                    />
                </div>
            </div>
        </div>
    );
}
