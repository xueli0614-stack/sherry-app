import React from 'react';
import { UserPersona } from '../types';
import { Brain, Heart, Users, AlertTriangle, Fingerprint, Zap } from './Icons';

interface PersonaDisplayProps {
  data: UserPersona;
}

const SectionCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  headerColor?: string;
}> = ({ title, icon, children, className = "", headerColor = "text-slate-800" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full ${className}`}>
    <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
      <span className={`${headerColor}`}>{icon}</span>
      <h3 className={`font-semibold text-sm uppercase tracking-wider ${headerColor}`}>{title}</h3>
    </div>
    <div className="p-6 flex-grow">
      {children}
    </div>
  </div>
);

export const PersonaDisplay: React.FC<PersonaDisplayProps> = ({ data }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in-up">
      
      {/* Header Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Fingerprint size={120} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 text-indigo-200 text-sm font-medium tracking-wide uppercase">
            <Zap size={16} /> 核心画像 (Core Persona)
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{data.personaName}</h1>
          <p className="text-indigo-100 text-lg md:text-xl font-light leading-relaxed opacity-90">
            {data.demographics}
          </p>
        </div>
      </div>

      {/* Psychological Insight Banner */}
      <div className="bg-slate-900 text-slate-200 px-6 py-4 rounded-lg border-l-4 border-indigo-500 shadow-sm flex gap-4 items-start">
        <Brain className="flex-shrink-0 text-indigo-400 mt-1" size={24} />
        <div>
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">深度心理驱动力</h4>
            <p className="italic text-slate-300 font-serif text-lg">"{data.psychologicalInsight}"</p>
        </div>
      </div>

      {/* Grid Layout for Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Motivations - Functional */}
        <SectionCard 
          title="功能性动机 (Functional)" 
          icon={<Zap size={20} />}
          headerColor="text-blue-600"
        >
          <p className="text-slate-600 leading-relaxed">
            {data.motivations.functional}
          </p>
        </SectionCard>

        {/* Motivations - Emotional */}
        <SectionCard 
          title="情感回报 (Emotional)" 
          icon={<Heart size={20} />}
          headerColor="text-rose-500"
        >
          <p className="text-slate-600 leading-relaxed">
            {data.motivations.emotional}
          </p>
        </SectionCard>

        {/* Motivations - Social */}
        <SectionCard 
          title="社交信号 (Social)" 
          icon={<Users size={20} />}
          headerColor="text-amber-600"
        >
          <p className="text-slate-600 leading-relaxed">
            {data.motivations.social}
          </p>
        </SectionCard>

        {/* Frustrations */}
        <SectionCard 
          title="核心痛点 (Frustrations)" 
          icon={<AlertTriangle size={20} />}
          headerColor="text-orange-600"
        >
          <ul className="space-y-3">
            {data.frustrations.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-orange-400 mt-2.5"></span>
                <span className="text-slate-600 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

      </div>
    </div>
  );
};