import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

const MOCK_ASSISTANTS = [
    { id: 'ast_1', name: 'Sarah Jones', role: 'assistant', avatar: 'https://i.pravatar.cc/150?u=ast_1', status: 'offline' },
    { id: 'ast_2', name: 'Mike Chen', role: 'assistant', avatar: 'https://i.pravatar.cc/150?u=ast_2', status: 'idle' },
    { id: 'ast_3', name: 'Emma Wilson', role: 'assistant', avatar: 'https://i.pravatar.cc/150?u=ast_3', status: 'busy' },
];

const MOCK_SCENARIOS = [
    {
        id: 'sc_1',
        title: 'Angry Customer - Late Delivery',
        clientName: 'John Doe',
        clientAvatar: 'https://i.pravatar.cc/150?u=client_1',
        initialMessage: "Where is my order?? It was supposed to be here yesterday! This is unacceptable.",
        context: "Client ordered a laptop. Delivery delayed by 2 days. Client is very angry.",
        difficulty: 'Hard'
    },
    {
        id: 'sc_2',
        title: 'Product Inquiry - Pricing',
        clientName: 'Alice Smith',
        clientAvatar: 'https://i.pravatar.cc/150?u=client_2',
        initialMessage: "Hi, I'm interested in the premium plan. Can you tell me if it includes API access?",
        context: "Potential lead. Wants details on Enterprise features.",
        difficulty: 'Easy'
    },
];

export const useStore = create(
    persist(
        (set, get) => ({
            user: null, // Current logged in user
            users: MOCK_ASSISTANTS, // "Database" of users
            scenarios: MOCK_SCENARIOS,
            sessions: [], // Active chat sessions

            // Auth
            login: (role, name = 'Admin User') => {
                const id = role === 'admin' ? 'admin_1' : 'ast_1'; // Default assistant for demo
                set({ user: { id, name, role, avatar: `https://i.pravatar.cc/150?u=${id}` } });
            },
            logout: () => set({ user: null }),

            // Admin Actions
            createSession: (assistantId, scenarioId) => {
                const scenario = get().scenarios.find(s => s.id === scenarioId);
                const assistant = get().users.find(u => u.id === assistantId);

                const newSession = {
                    id: uuidv4(),
                    assistantId,
                    assistantName: assistant.name,
                    scenarioId,
                    clientName: scenario.clientName,
                    clientAvatar: scenario.clientAvatar,
                    messages: [
                        {
                            id: uuidv4(),
                            senderId: 'client', // 'client' or assistantId
                            text: scenario.initialMessage,
                            timestamp: Date.now(),
                            type: 'text' // text, image, video
                        }
                    ],
                    status: 'active',
                    startedAt: Date.now(),
                    metadata: scenario // Store scenario details
                };

                set(state => ({ sessions: [newSession, ...state.sessions] }));
                return newSession.id;
            },

            // Chat Actions
            sendMessage: (sessionId, text, type = 'text', attachmentUrl = null) => {
                const { user } = get();
                const newMessage = {
                    id: uuidv4(),
                    senderId: user.role === 'admin' ? 'client' : user.id, // Admin sends as client
                    senderName: user.role === 'admin' ? 'Client' : user.name,
                    text,
                    type,
                    attachmentUrl,
                    timestamp: Date.now(),
                };

                set(state => ({
                    sessions: state.sessions.map(s =>
                        s.id === sessionId
                            ? { ...s, messages: [...s.messages, newMessage] }
                            : s
                    )
                }));
            },

            // Admin intervention (sending as Client explicitly)
            sendAsClient: (sessionId, text) => {
                const newMessage = {
                    id: uuidv4(),
                    senderId: 'client',
                    senderName: 'Client', // display name
                    text,
                    type: 'text',
                    timestamp: Date.now(),
                };
                set(state => ({
                    sessions: state.sessions.map(s =>
                        s.id === sessionId
                            ? { ...s, messages: [...s.messages, newMessage] }
                            : s
                    )
                }));
            },

            endSession: (sessionId) => {
                set(state => ({
                    sessions: state.sessions.map(s =>
                        s.id === sessionId ? { ...s, status: 'completed' } : s
                    )
                }));
            }
        }),
        {
            name: 'platform-storage',
            getStorage: () => localStorage,
        }
    )
);
