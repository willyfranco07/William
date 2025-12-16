import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { Button, Card, Badge } from '../../components/ui';
import { MessageCircle, LogOut } from 'lucide-react';

export default function AssistantHome() {
    const navigate = useNavigate();
    const { user, sessions, logout } = useStore();

    // Filter sessions where this assistant is the assignee
    const mySessions = sessions.filter(s => s.assistantId === user?.id && s.status === 'active');

    return (
        <div className="min-h-screen bg-background p-4 md:p-8 font-sans text-white">
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Workspace</h1>
                    <p className="text-zinc-400">Welcome back, {user?.name}</p>
                </div>
                <Button variant="ghost" onClick={() => { logout(); navigate('/'); }}>
                    <LogOut size={20} className="mr-2" /> Logout
                </Button>
            </header>

            <div>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Active Conversations
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mySessions.length === 0 ? (
                        <div className="col-span-full p-12 text-center border border-dashed border-white/10 rounded-xl text-zinc-500">
                            No active chats. waiting for incoming connection...
                        </div>
                    ) : (
                        mySessions.map(session => (
                            <Card
                                key={session.id}
                                className="hover:border-primary/50 cursor-pointer transition-all group"
                                onClick={() => navigate(`/assistant/chat/${session.id}`)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={session.clientAvatar}
                                            alt={session.clientName}
                                            className="w-12 h-12 rounded-full ring-2 ring-white/10"
                                        />
                                        <div>
                                            <h3 className="font-bold text-lg text-white">{session.clientName}</h3>
                                            <p className="text-xs text-zinc-400">Incoming Support Request</p>
                                        </div>
                                    </div>
                                    <Badge>New</Badge>
                                </div>

                                <div className="p-3 bg-white/5 rounded-lg mb-4">
                                    <p className="text-sm text-zinc-300 line-clamp-2">
                                        {session.messages[session.messages.length - 1]?.text}
                                    </p>
                                </div>

                                <Button className="w-full group-hover:bg-primary transition-colors">
                                    Open Chat <MessageCircle size={18} className="ml-2" />
                                </Button>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
