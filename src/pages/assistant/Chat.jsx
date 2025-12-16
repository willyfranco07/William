import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { ChatWindow } from '../../components/ChatWindow';
import { Button } from '../../components/ui';
import { ArrowLeft } from 'lucide-react';

export default function AssistantChat() {
    const { sessionId } = useParams();
    const navigate = useNavigate();
    const { user, sessions, sendMessage } = useStore();

    const session = sessions.find(s => s.id === sessionId);

    if (!session) {
        return <div className="p-8 text-white">Chat session not found or closed.</div>;
    }

    const handleSend = (text, type = 'text') => {
        if (!user) return;
        sendMessage(sessionId, text, type);
    };

    return (
        <div className="h-screen bg-black flex flex-col font-sans">
            <div className="h-14 bg-zinc-900 border-b border-white/5 flex items-center px-4">
                <Button variant="ghost" onClick={() => navigate('/assistant')} className="text-zinc-400 hover:text-white mr-2">
                    <ArrowLeft size={20} />
                </Button>
                <h1 className="font-semibold text-white">Support Console</h1>
            </div>

            <div className="flex-1 p-4 md:p-6 overflow-hidden max-w-5xl mx-auto w-full">
                <ChatWindow
                    messages={session.messages}
                    currentUser={user} // Assistant is "Me"
                    chatPartner={{ name: session.clientName, avatar: session.clientAvatar }}
                    onSend={handleSend}
                />
            </div>
        </div>
    );
}
