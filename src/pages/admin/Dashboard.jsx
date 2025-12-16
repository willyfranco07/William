import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../lib/store';
import { Button, Card, Badge, Input } from '../../components/ui';
import { Play, Users, MessageSquare, Activity, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
    const navigate = useNavigate();
    const { users, scenarios, sessions, createSession, logout } = useStore();
    const assistants = users.filter(u => u.role === 'assistant');

    const [selectedAssistant, setSelectedAssistant] = useState(assistants[0]?.id);
    const [selectedScenario, setSelectedScenario] = useState(scenarios[0]?.id);

    const handleStart = () => {
        const sessionId = createSession(selectedAssistant, selectedScenario);
        navigate(`/admin/monitor/${sessionId}`);
    };

    return (
        <div className="min-h-screen bg-background p-8 font-sans text-white">
            {/* Header */}
            <header className="flex items-center justify-between mb-12">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Command Center
                    </h1>
                    <p className="text-zinc-400">Super Admin Dashboard</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" onClick={logout}>Logout</Button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {[
                    { icon: Users, label: 'Assistants', value: assistants.length, color: 'text-blue-400' },
                    { icon: Activity, label: 'Active Sessions', value: sessions.filter(s => s.status === 'active').length, color: 'text-green-400' },
                    { icon: MessageSquare, label: 'Scenarios', value: scenarios.length, color: 'text-purple-400' },
                    { icon: Monitor, label: 'Simulations Run', value: sessions.length, color: 'text-pink-400' },
                ].map((stat, i) => (
                    <Card key={i} className="flex items-center gap-4 hover:bg-white/5 transition-colors">
                        <div className={`p-3 rounded-lg bg-white/5 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Launch Console */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="h-full border-primary/20 bg-primary/5">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Play className="text-primary" size={20} /> Launch Simulation
                        </h2>

                        <div className="space-y-6">
                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Select Assistant</label>
                                <select
                                    className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-primary/50 outline-none"
                                    value={selectedAssistant}
                                    onChange={(e) => setSelectedAssistant(e.target.value)}
                                >
                                    {assistants.map(a => (
                                        <option key={a.id} value={a.id}>{a.name} ({a.status})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Select Scenario</label>
                                <select
                                    className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:border-primary/50 outline-none"
                                    value={selectedScenario}
                                    onChange={(e) => setSelectedScenario(e.target.value)}
                                >
                                    {scenarios.map(s => (
                                        <option key={s.id} value={s.id}>{s.title} - {s.difficulty}</option>
                                    ))}
                                </select>

                                {/* Scenario details preview */}
                                <div className="mt-4 p-4 bg-black/20 rounded-lg border border-white/5 text-sm">
                                    <p className="text-zinc-500 mb-1">Context:</p>
                                    <p className="italic text-zinc-300">
                                        {scenarios.find(s => s.id === selectedScenario)?.context}
                                    </p>
                                </div>
                            </div>

                            <Button onClick={handleStart} className="w-full py-4 text-lg shadow-primary/20 shadow-xl">
                                Start Simulation
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Active Sessions List */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold">Active Sessions</h2>
                        <Badge variant="default">{sessions.filter(s => s.status === 'active').length} Live</Badge>
                    </div>

                    <div className="space-y-4">
                        {sessions.length === 0 ? (
                            <div className="text-center p-12 border border-dashed border-white/10 rounded-xl text-zinc-500">
                                No active simulations. Start one to begin monitoring.
                            </div>
                        ) : (
                            sessions.map(session => (
                                <motion.div
                                    key={session.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                >
                                    <Card className="group hover:border-white/20 transition-all cursor-pointer" onClick={() => navigate(`/admin/monitor/${session.id}`)}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-300 font-bold">
                                                        {session.clientName[0]}
                                                    </div>
                                                    {session.status === 'active' && <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-black animate-pulse" />}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-white">{session.metadata.title}</h3>
                                                    <p className="text-sm text-zinc-400">
                                                        Assistant: <span className="text-zinc-200">{session.assistantName}</span> • Client: <span className="text-zinc-200">{session.clientName}</span>
                                                    </p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                                Monitor <Monitor size={16} className="ml-2" />
                                            </Button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
