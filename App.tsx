import React, { useState } from 'react';
import { POSTS_DATA } from './constants';
import { TabID, Tab } from './types';
import CountdownTimer from './components/CountdownTimer';
import DashboardView from './components/DashboardView';
import CalendarView from './components/CalendarView';
import { LayoutDashboard, Calendar, Layers, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabID>('overview');

  const tabs: Tab[] = [
    { id: 'overview', label: 'Visão Geral' },
    { id: 'all', label: 'Calendário Completo' },
    { id: 'fase1', label: 'Fase 1: Aquecimento' },
    { id: 'fase2', label: 'Fase 2: Boom' },
    { id: 'fase3', label: 'Fase 3: Urgência' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-gold-500/30 overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-10 gap-6">
          <div className="space-y-2">
            <h2 className="text-gold-500 font-medium tracking-widest text-sm uppercase">Painel de Campanha</h2>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Gusttavo Lima
              <span className="text-slate-600 mx-3 font-light">|</span>
              <span className="text-2xl md:text-3xl font-light text-slate-300">Xangri-lá</span>
            </h1>
            <div className="flex items-center text-slate-400 text-sm gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>@ Maori Beach Club &bull; 09 Jan 2026</span>
            </div>
          </div>
          
          <CountdownTimer />
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-8 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex space-x-2 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 border
                    ${isActive 
                      ? 'bg-white text-slate-900 border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                      : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:border-slate-600 hover:text-white backdrop-blur-sm'
                    }
                  `}
                >
                  {tab.id === 'overview' && <LayoutDashboard className="w-4 h-4" />}
                  {tab.id === 'all' && <Calendar className="w-4 h-4" />}
                  {tab.id.startsWith('fase') && <Layers className="w-4 h-4" />}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-1">
          {activeTab === 'overview' ? (
            <div className="space-y-8">
              <DashboardView />
              
              {/* Mini List Preview for Overview */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-gold-500" />
                    Próximas Atividades
                  </h3>
                  <button 
                    onClick={() => setActiveTab('all')}
                    className="text-sm text-neon-blue hover:text-white transition-colors"
                  >
                    Ver todas &rarr;
                  </button>
                </div>
                <CalendarView posts={POSTS_DATA.slice(0, 5)} activeTab="overview" />
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">
                  Cronograma Detalhado
                </h3>
                <span className="text-slate-500 text-sm">
                  {activeTab === 'all' 
                    ? `${POSTS_DATA.length} Posts totais` 
                    : `${POSTS_DATA.filter(p => p.phase === activeTab).length} Posts nesta fase`
                  }
                </span>
              </div>
              <CalendarView posts={POSTS_DATA} activeTab={activeTab} />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-800/50 text-center text-slate-500 text-sm">
          <p className="flex items-center justify-center gap-2">
            Criado por <span className="text-gold-500 font-medium">@ipaisca</span>
            &bull; All Rights Reserved 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default App;