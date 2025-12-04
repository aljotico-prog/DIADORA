import { ReactNode } from 'react';

export interface GeneralInfo {
  momento: string;
  duracion: string;
  tipo: string;
  evidencia: string;
}

export interface Stage {
  title: string;
  duration: string;
  purpose: string;
  activities: string[];
  strategy: string;
}

export interface DevelopmentStageItem {
  etapa: string;
  paginas: string;
  actividad: string;
  pensamiento: string;
}

export interface DevelopmentStage {
  title: string;
  duration: string;
  purpose: string;
  stages: DevelopmentStageItem[];
  orientaciones: string[];
  strategy: string;
}

export interface LessonPlan {
  id: number;
  title: string;
  general: GeneralInfo;
  proposito: {
    description: string;
    alineacion: string;
  };
  saberes: {
    esenciales: string[];
    competencia: string;
    desempeno: string;
  };
  desarrollo: {
    apertura: Stage;
    central: DevelopmentStage;
    cierre: Stage;
  };
  evidencias: string[];
  observaciones: {
    obs: string;
    acciones: string[];
  };
  reflexion: string;
}

export interface SubjectArea {
  id: string;
  name: string;
  iconName: 'book' | 'calculator' | 'dna' | 'flask' | 'atom' | 'globe' | 'languages'; // Added 'languages' for English
  description: string;
  color: string;
  plans: LessonPlan[];
}