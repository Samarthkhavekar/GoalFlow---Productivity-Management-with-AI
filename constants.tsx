import React from 'react';
import type { GoalRank, AuraTag } from './types';

const GoalsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const TodayIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const ProfileIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const GeminiIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 12l4.293 4.293a1 1 0 010 1.414L13 20m5-13l2.293 2.293a1 1 0 000 1.414L16 12l4.293 4.293a1 1 0 000 1.414L18 20M9 3a2 2 0 00-2 2v14a2 2 0 002 2h6a2 2 0 002-2V5a2 2 0 00-2-2H9z" /></svg>;
const CalendarIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const WeeklyIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>;
const AnalyticsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>;

export const NAV_ITEMS = [
  { name: 'Goals', icon: <GoalsIcon /> },
  { name: 'Today', icon: <TodayIcon /> },
  { name: 'Profile', icon: <ProfileIcon /> },
  { name: 'Gemini', icon: <GeminiIcon /> },
  { name: 'Calendar', icon: <CalendarIcon /> },
  { name: 'Weekly', icon: <WeeklyIcon /> },
  { name: 'Analytics', icon: <AnalyticsIcon /> },
];

export const GOAL_RANKS: GoalRank[] = [
    { level: 'Initiate', min: 0, max: 9, color: 'bg-gray-500' },
    { level: 'Aspirant', min: 10, max: 29, color: 'bg-blue-500' },
    { level: 'Achiever', min: 30, max: 59, color: 'bg-green-500' },
    { level: 'Virtuoso', min: 60, max: 89, color: 'bg-purple-500' },
    { level: 'Master', min: 90, max: 99, color: 'bg-yellow-500' },
    { level: 'Legend', min: 100, max: 100, color: 'bg-gradient-to-r from-pink-500 to-yellow-500' },
];

export const AURA_TAGS: AuraTag[] = [
    { tag: 'Slacking', min: -Infinity, color: 'text-red-500' },
    { tag: 'Getting Started', min: 0, color: 'text-gray-400' },
    { tag: 'Warming Up', min: 50, color: 'text-blue-400' },
    { tag: 'Consistent', min: 100, color: 'text-green-400' },
    { tag: 'In the Zone', min: 250, color: 'text-purple-400' },
    { tag: 'Unstoppable', min: 500, color: 'text-yellow-400' },
];
