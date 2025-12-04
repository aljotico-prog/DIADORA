import React from 'react';
import { LessonPlan } from '../types';
import { Clock, Book, Brain, Target, Users, ListChecks, Lightbulb, AlertCircle, FileCheck, CheckCircle2 } from 'lucide-react';

interface MomentViewProps {
  plan: LessonPlan;
}

const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; icon?: React.ReactNode }> = ({ children, className = "", title, icon }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
    {(title || icon) && (
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-2">
        {icon && <span className="text-indigo-600">{icon}</span>}
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>
    )}
    <div className="p-6">
      {children}
    </div>
  </div>
);

const Badge: React.FC<{ children: React.ReactNode; color?: 'blue' | 'green' | 'amber' | 'purple' }> = ({ children, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-emerald-100 text-emerald-800',
    amber: 'bg-amber-100 text-amber-800',
    purple: 'bg-purple-100 text-purple-800'
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
};

export const MomentView: React.FC<MomentViewProps> = ({ plan }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* General Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><Clock size={20} /></div>
            <div>
              <p className="text-xs text-blue-600 font-medium uppercase tracking-wider">Duración</p>
              <p className="font-bold text-slate-900">{plan.general.duracion}</p>
            </div>
          </div>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><Users size={20} /></div>
            <div>
              <p className="text-xs text-purple-600 font-medium uppercase tracking-wider">Tipo de Clase</p>
              <p className="font-bold text-slate-900">{plan.general.tipo}</p>
            </div>
          </div>
        </Card>
        <Card className="md:col-span-2 bg-emerald-50 border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><FileCheck size={20} /></div>
            <div>
              <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">Evidencia Principal</p>
              <p className="font-bold text-slate-900">{plan.general.evidencia}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Purpose & Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <Card title="Propósito Pedagógico" icon={<Target size={20} />}>
              <blockquote className="text-lg text-slate-700 italic border-l-4 border-indigo-500 pl-4 mb-4">
                "{plan.proposito.description}"
              </blockquote>
              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="text-sm font-semibold text-indigo-900 mb-1">Alineación Guía Saber 11 (2026)</p>
                <p className="text-sm text-indigo-800">{plan.proposito.alineacion}</p>
              </div>
           </Card>
        </div>
        <div>
          <Card title="Competencia Saber 11" icon={<Brain size={20} />}>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {plan.saberes.competencia}
            </p>
            <div className="border-t pt-4">
               <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Saberes Esenciales</p>
               <ul className="space-y-2">
                 {plan.saberes.esenciales.map((saber, i) => (
                   <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                     <CheckCircle2 size={14} className="mt-1 text-emerald-500 shrink-0" />
                     <span>{saber}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </Card>
        </div>
      </div>

      {/* Class Development Timeline */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <ListChecks className="text-indigo-600" />
          Desarrollo de la Clase
        </h2>
        
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-6 space-y-12 pb-4">
          
          {/* Apertura */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-slate-800">{plan.desarrollo.apertura.title}</h3>
               <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">{plan.desarrollo.apertura.duration}</span>
            </div>
            
            <Card className="border-l-4 border-l-blue-500">
              <div className="mb-4">
                <p className="text-sm font-semibold text-slate-500 uppercase mb-1">Propósito</p>
                <p className="text-slate-700">{plan.desarrollo.apertura.purpose}</p>
              </div>
              <ul className="list-disc list-inside space-y-2 text-slate-600 mb-4 bg-slate-50 p-4 rounded-lg">
                {plan.desarrollo.apertura.activities.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 px-3 py-2 rounded border border-blue-100">
                <Lightbulb size={16} />
                <span className="font-medium">Estrategia ADN:</span> {plan.desarrollo.apertura.strategy}
              </div>
            </Card>
          </div>

          {/* Central */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-slate-800">{plan.desarrollo.central.title}</h3>
               <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">{plan.desarrollo.central.duration}</span>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-4">
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                   <thead className="bg-slate-50 border-b border-slate-200">
                     <tr>
                       <th className="px-6 py-3 font-semibold text-slate-700">Etapa / Páginas</th>
                       <th className="px-6 py-3 font-semibold text-slate-700">Actividad</th>
                       <th className="px-6 py-3 font-semibold text-slate-700">Competencia</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {plan.desarrollo.central.stages.map((stage, idx) => (
                       <tr key={idx} className="hover:bg-slate-50/50">
                         <td className="px-6 py-4 align-top w-1/4">
                           <div className="font-medium text-slate-800">{stage.etapa}</div>
                           <div className="text-xs text-slate-500 mt-1">{stage.paginas}</div>
                         </td>
                         <td className="px-6 py-4 text-slate-600 align-top">
                           {stage.actividad}
                         </td>
                         <td className="px-6 py-4 align-top w-1/5">
                            <Badge color="purple">{stage.pensamiento}</Badge>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
               <div className="p-4 bg-indigo-50 border-t border-indigo-100">
                  <p className="text-xs font-bold text-indigo-800 uppercase mb-2">Orientaciones Docente</p>
                  <div className="flex flex-wrap gap-2">
                    {plan.desarrollo.central.orientaciones.map((orient, i) => (
                      <span key={i} className="text-sm text-indigo-700 bg-white px-2 py-1 rounded border border-indigo-200 shadow-sm">
                        {orient}
                      </span>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Cierre */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
               <h3 className="text-xl font-bold text-slate-800">{plan.desarrollo.cierre.title}</h3>
               <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">{plan.desarrollo.cierre.duration}</span>
            </div>
            
             <Card className="border-l-4 border-l-emerald-500">
              <ul className="space-y-3 text-slate-600 mb-4">
                {plan.desarrollo.cierre.activities.map((act, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    {act}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-2 rounded border border-emerald-100">
                <Lightbulb size={16} />
                <span className="font-medium">Estrategia ADN:</span> {plan.desarrollo.cierre.strategy}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer Grid: Evidence, Observation, Reflection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card title="Observaciones y Mejora" icon={<AlertCircle size={20} className="text-amber-500"/>} className="border-t-4 border-t-amber-500">
            <p className="text-slate-700 mb-4 italic">"{plan.observaciones.obs}"</p>
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-xs font-bold text-amber-800 uppercase mb-2">Acciones de Mejora</p>
              <ul className="space-y-1">
                {plan.observaciones.acciones.map((acc, i) => (
                  <li key={i} className="text-sm text-amber-900 flex items-start gap-2">
                     <span className="text-amber-500 mt-1">→</span> {acc}
                  </li>
                ))}
              </ul>
            </div>
         </Card>

         <Card title="Reflexión Docente" icon={<Brain size={20} className="text-indigo-500"/>} className="border-t-4 border-t-indigo-500 bg-slate-50">
            <p className="text-slate-700 leading-relaxed italic">
              "{plan.reflexion}"
            </p>
            <div className="mt-6 pt-4 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Evidencias Clave</p>
              <div className="flex flex-wrap gap-2">
                {plan.evidencias.map((ev, i) => (
                   <span key={i} className="text-xs bg-white border border-slate-200 px-2 py-1 rounded text-slate-600">
                     {ev}
                   </span>
                ))}
              </div>
            </div>
         </Card>
      </div>
    </div>
  );
};