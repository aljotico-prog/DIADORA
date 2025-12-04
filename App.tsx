import React, { useState } from 'react';
import { areas } from './data';
import { SubjectArea } from './types';
import { MomentView } from './components/MomentView';
import { BookOpen, GraduationCap, ChevronRight, Calculator, Book, ArrowLeft, Dna, FlaskConical, Atom, Globe, Languages } from 'lucide-react';

// URL del logo proporcionado (versión texto blanco)
const LOGO_URL = "https://i.ibb.co/VMyh024/logo-Edu-Ca-Te-Texto-Blanco.png";

const App: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<SubjectArea | null>(null);
  const [activePlanId, setActivePlanId] = useState<number>(1);

  const handleAreaSelect = (area: SubjectArea) => {
    setSelectedArea(area);
    setActivePlanId(1); // Reset to first moment when changing area
  };

  const activePlan = selectedArea 
    ? (selectedArea.plans.find(p => p.id === activePlanId) || selectedArea.plans[0])
    : null;

  // Icon mapping helper
  const renderIcon = (iconName: string, size: number, className: string) => {
    if (iconName === 'calculator') return <Calculator size={size} className={className} />;
    if (iconName === 'dna') return <Dna size={size} className={className} />;
    if (iconName === 'flask') return <FlaskConical size={size} className={className} />;
    if (iconName === 'atom') return <Atom size={size} className={className} />;
    if (iconName === 'globe') return <Globe size={size} className={className} />;
    if (iconName === 'languages') return <Languages size={size} className={className} />;
    return <Book size={size} className={className} />;
  };

  // Helper for dynamic colors
  const getThemeColors = (color: string) => {
    const themes: Record<string, { border: string, bg: string, text: string, hover: string }> = {
      indigo: {
        border: 'border-indigo-100 hover:border-indigo-500',
        bg: 'bg-indigo-600',
        text: 'text-indigo-600',
        hover: 'text-indigo-300'
      },
      emerald: {
        border: 'border-emerald-100 hover:border-emerald-500',
        bg: 'bg-emerald-600',
        text: 'text-emerald-600',
        hover: 'text-emerald-300'
      },
      cyan: {
        border: 'border-cyan-100 hover:border-cyan-500',
        bg: 'bg-cyan-600',
        text: 'text-cyan-600',
        hover: 'text-cyan-300'
      },
      rose: {
        border: 'border-rose-100 hover:border-rose-500',
        bg: 'bg-rose-600',
        text: 'text-rose-600',
        hover: 'text-rose-300'
      },
      violet: {
        border: 'border-violet-100 hover:border-violet-500',
        bg: 'bg-violet-600',
        text: 'text-violet-600',
        hover: 'text-violet-300'
      },
      amber: {
        border: 'border-amber-100 hover:border-amber-500',
        bg: 'bg-amber-600',
        text: 'text-amber-600',
        hover: 'text-amber-300'
      },
      orange: {
        border: 'border-orange-100 hover:border-orange-500',
        bg: 'bg-orange-600',
        text: 'text-orange-600',
        hover: 'text-orange-300'
      }
    };
    return themes[color] || themes.indigo;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header - Changed to Dark Theme to support White Text Logo */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {selectedArea ? (
              <button 
                onClick={() => setSelectedArea(null)}
                className="p-2 hover:bg-slate-800 rounded-full text-slate-300 hover:text-white transition-colors"
                title="Volver a Áreas"
              >
                <ArrowLeft size={24} />
              </button>
            ) : (
              // Logo display on home screen
              <div className="flex-shrink-0">
                 <img 
                   src={LOGO_URL} 
                   alt="EduCaTe Para el Saber" 
                   className="h-14 object-contain"
                   onError={(e) => {
                     // Fallback in case image fails
                     e.currentTarget.style.display = 'none';
                     const parent = e.currentTarget.parentElement;
                     if (parent) {
                       parent.innerHTML = '<div class="bg-indigo-600 p-2 rounded-lg text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10v6"/><path d="M20 16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M1 10v6"/><path d="M23 10v6"/><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div>';
                     }
                   }}
                 />
              </div>
            )}
            
            <div className={selectedArea ? "" : "hidden md:block"}>
              <h1 className="text-xl font-bold text-white leading-none">
                {selectedArea ? selectedArea.name : ''}
              </h1>
              {selectedArea && (
                <span className="text-xs text-slate-400 font-medium block mt-1">
                  Planeación de Clase
                </span>
              )}
            </div>
          </div>
          
          <div className="hidden md:flex text-sm text-slate-400 items-center gap-2">
            <span>Grado 11</span>
            <ChevronRight size={14} />
            <span className="text-indigo-400 font-medium">Saber 11 - 2026</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {!selectedArea ? (
          // Area Selection View
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Selecciona un Área de Conocimiento</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {areas.map((area) => {
                const theme = getThemeColors(area.color);
                return (
                  <button
                    key={area.id}
                    onClick={() => handleAreaSelect(area)}
                    className={`
                      group relative overflow-hidden rounded-2xl p-8 text-left transition-all duration-300
                      bg-white border-2 hover:shadow-xl hover:-translate-y-1
                      ${theme.border}
                    `}
                  >
                    <div className={`
                      absolute top-0 right-0 p-16 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150
                      ${theme.bg}
                    `} />
                    
                    <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                      <div className={`
                        w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-lg
                        ${theme.bg}
                      `}>
                        {renderIcon(area.iconName, 28, "text-white")}
                      </div>
                      
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{area.name}</h3>
                        <p className="text-slate-600 leading-relaxed text-sm">{area.description}</p>
                      </div>

                      <div className="flex items-center text-sm font-semibold text-slate-400 group-hover:text-slate-800 transition-colors">
                        <span>Ver {area.plans.length} Momentos</span>
                        <ChevronRight size={16} className="ml-1" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          // Lesson Plan View
          <>
            {/* Navigation Tabs */}
            <div className="mb-8 overflow-x-auto pb-2 md:pb-0">
              <nav className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm border border-slate-200 w-fit mx-auto md:mx-0">
                {selectedArea.plans.map((plan) => {
                  const theme = getThemeColors(selectedArea.color);
                  const isActive = activePlanId === plan.id;
                  
                  return (
                    <button
                      key={plan.id}
                      onClick={() => setActivePlanId(plan.id)}
                      className={`
                        flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap
                        ${isActive 
                          ? `${theme.bg} text-white shadow-md ring-1 ring-black/5` 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }
                      `}
                    >
                      <BookOpen size={16} className={isActive ? 'text-white/90' : 'text-slate-400'} />
                      {plan.title.split('–')[0].trim()}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Dynamic Title */}
            {activePlan && (
              <div className="mb-6 animate-in fade-in duration-300">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                   {activePlan.title}
                </h2>
                <p className="mt-2 text-lg text-slate-600 max-w-3xl">
                  {activePlan.proposito.description}
                </p>
              </div>
            )}

            {/* Plan Content */}
            {activePlan && <MomentView key={activePlan.id} plan={activePlan} />}
          </>
        )}
        
      </main>
    </div>
  );
};

export default App;