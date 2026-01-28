
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { Goal, Phase, Task } from '../types';
import Header from './Header';

interface GeneratedPhase {
    name: string;
    duration: string;
    tasks: { name: string }[];
}

interface GeneratedPlan {
    goalName: string;
    deadline: string;
    phases: GeneratedPhase[];
}

interface GeminiViewProps {
  goals: Goal[];
  onImportGoal: (goal: Goal) => void;
}

const GeminiView: React.FC<GeminiViewProps> = ({ goals, onImportGoal }) => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const handleGeneratePlan = async () => {
        if (!prompt) return;
        setLoading(true);
        setError(null);
        setGeneratedPlan(null);
        setSuccessMsg(null);

        try {
            const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
            const userGoalsContext = goals.map(g => `- ${g.name}`).join('\n');
            
            const fullPrompt = `
                Goal: "${prompt}"
                Context: User's existing goals include: ${userGoalsContext}
                Instruction: Create a structured goal plan in JSON. Include phases and 2-3 specific tasks per phase. Use realistic durations.
            `;

            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: fullPrompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            goalName: { type: Type.STRING },
                            deadline: { type: Type.STRING, description: 'ISO Date format YYYY-MM-DD' },
                            phases: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        name: { type: Type.STRING },
                                        duration: { type: Type.STRING },
                                        tasks: {
                                            type: Type.ARRAY,
                                            items: {
                                                type: Type.OBJECT,
                                                properties: {
                                                    name: { type: Type.STRING },
                                                },
                                                required: ['name'],
                                            },
                                        },
                                    },
                                    required: ['name', 'duration', 'tasks'],
                                },
                            },
                        },
                        required: ['goalName', 'deadline', 'phases'],
                    },
                    systemInstruction: "You are Aura, a top-tier productivity architect. Plan goals logically.",
                },
            });
            const text = response.text.trim();
            const plan = JSON.parse(text);
            setGeneratedPlan(plan);
        } catch (e: any) {
            console.error(e);
            setError(`Aura encountered an issue: ${e.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToGoals = () => {
        if (!generatedPlan) return;

        const now = new Date();
        const newGoal: Goal = {
            id: `goal-ai-${Date.now()}`,
            name: generatedPlan.goalName,
            deadline: generatedPlan.deadline,
            phases: generatedPlan.phases.map((p, pIdx) => {
                const pStartDate = new Date(now);
                pStartDate.setDate(pStartDate.getDate() + (pIdx * 14)); // simple offset logic
                const pEndDate = new Date(pStartDate);
                pEndDate.setDate(pEndDate.getDate() + 14);

                return {
                    id: `phase-ai-${Date.now()}-${pIdx}`,
                    name: p.name,
                    startDate: pStartDate.toISOString().split('T')[0],
                    endDate: pEndDate.toISOString().split('T')[0],
                    tasks: p.tasks.map((t, tIdx) => ({
                        id: `task-ai-${Date.now()}-${pIdx}-${tIdx}`,
                        name: t.name,
                        completed: false,
                        startDate: pStartDate.toISOString(),
                        endDate: new Date(pStartDate.getTime() + 3600000 * 2).toISOString(), // 2 hours
                    }))
                };
            })
        };

        onImportGoal(newGoal);
        setGeneratedPlan(null);
        setPrompt('');
        setSuccessMsg('Goal added successfully to your list!');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Header title="Aura AI Planner" />
            <div className="bg-secondary p-8 rounded-2xl shadow-xl border border-white/5 space-y-8">
                <div className="flex flex-col space-y-3">
                    <label className="text-lg font-semibold text-text-primary">What's your next big achievement?</label>
                    <div className="relative">
                        <textarea
                            rows={3}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., 'Master Python in 3 months' or 'Organize a charity marathon'"
                            className="block w-full bg-primary border-transparent rounded-xl shadow-inner p-4 text-text-primary focus:ring-2 focus:ring-accent transition-all resize-none"
                            disabled={loading}
                        />
                        <div className="absolute bottom-3 right-3">
                             <button
                                onClick={handleGeneratePlan}
                                disabled={loading || !prompt}
                                className="bg-accent hover:bg-accent-hover text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg flex items-center space-x-2 disabled:opacity-50"
                            >
                                {loading ? 'Planning...' : 'Ask Aura'}
                            </button>
                        </div>
                    </div>
                </div>

                {successMsg && <div className="p-4 bg-green-500/20 text-green-400 rounded-xl text-center font-medium border border-green-500/30 animate-pulse">{successMsg}</div>}
                {error && <div className="p-4 bg-red-500/20 text-red-400 rounded-xl text-center font-medium border border-red-500/30">{error}</div>}
                
                {generatedPlan && (
                    <div className="space-y-6 animate-fade-in-up">
                        <div className="flex justify-between items-end border-b border-white/10 pb-4">
                            <div>
                                <h3 className="text-3xl font-black text-white">{generatedPlan.goalName}</h3>
                                <p className="text-text-secondary">Target: {generatedPlan.deadline}</p>
                            </div>
                            <button 
                                onClick={handleAddToGoals}
                                className="bg-white text-primary font-bold py-3 px-8 rounded-xl hover:bg-accent hover:text-white transition-all transform hover:scale-105"
                            >
                                Accept Plan & Start
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {generatedPlan.phases.map((phase, idx) => (
                                <div key={idx} className="bg-primary/50 p-5 rounded-xl border border-white/5">
                                    <h4 className="text-accent font-bold mb-3">{phase.name} <span className="text-xs text-text-secondary ml-2">({phase.duration})</span></h4>
                                    <ul className="space-y-2">
                                        {phase.tasks.map((task, tidx) => (
                                            <li key={tidx} className="flex items-start space-x-2 text-sm text-text-primary">
                                                <span className="text-accent">•</span>
                                                <span>{task.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GeminiView;
