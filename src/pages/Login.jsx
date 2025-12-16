import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, User, Info } from 'lucide-react';
import { useStore } from '../lib/store';
import { Button, Card } from '../components/ui';

export default function Login() {
    const navigate = useNavigate();
    const login = useStore(state => state.login);

    const handleLogin = (role) => {
        login(role);
        navigate(role === 'admin' ? '/admin' : '/assistant');
    };

    return (
        <div className="min-h-screen grid place-items-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-background to-background relative overflow-hidden">

            {/* Background Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-4 relative z-10"
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-white/50 mb-2">
                        Training<span className="text-primary">OS</span>
                    </h1>
                    <p className="text-zinc-400">Assistant Evaluation Platform</p>
                </div>

                <div className="grid gap-4">
                    <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => handleLogin('admin')}>
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 text-primary transition-colors">
                                <Shield size={24} />
                            </div>
                            <div className="text-left">
                                <h3 className="text-lg font-semibold text-white">Super Admin</h3>
                                <p className="text-zinc-400 text-sm">Manage scenarios and monitor chats</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-secondary/50 transition-colors cursor-pointer group" onClick={() => handleLogin('assistant')}>
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 text-secondary transition-colors">
                                <User size={24} />
                            </div>
                            <div className="text-left">
                                <h3 className="text-lg font-semibold text-white">Assistant</h3>
                                <p className="text-zinc-400 text-sm">Take training calls and chats</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-zinc-500 flex items-center justify-center gap-1">
                        <Info size={12} /> Demo Mode: No password required.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
