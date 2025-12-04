import { SubjectArea, LessonPlan } from './types';

const lecturaCriticaPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Exploración",
    general: {
      momento: "1 – Exploración",
      duracion: "120 minutos",
      tipo: "Saber Lab Presencial",
      evidencia: "Taller Diagnóstico y Saberes Previos, págs. 8–14"
    },
    proposito: {
      description: "Diagnosticar el nivel de comprensión lectora literal y activar conocimientos previos sobre tipologías textuales y extracción de información explícita.",
      alineacion: "Identificar y comprender los contenidos locales que conforman un texto."
    },
    saberes: {
      esenciales: [
        "Identificación de información explícita",
        "Reconocimiento de tipologías textuales (narrativo, expositivo, discontinuo)",
        "Lectura literal y paráfrasis",
        "Identificación de elementos locales (personajes, lugares, fechas)"
      ],
      competencia: "Comprender el sentido local del texto identificando afirmaciones específicas y relaciones semánticas básicas.",
      desempeno: "El estudiante identifica información explícita en textos diversos y reconoce su tipología y elementos básicos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Diagnóstico y Motivación",
        duration: "20 minutos",
        purpose: "Despertar el interés por la lectura crítica y evaluar preconceptos.",
        activities: [
          "Dinámica 'Teléfono roto visual': Interpretación de imágenes.",
          "Discusión: ¿Por qué malinterpretamos lo que leemos?",
          "Presentación de la ruta de aprendizaje del periodo.",
          "Objetivo: Reconocer qué dice el texto realmente (nivel literal)."
        ],
        strategy: "Gamificación y problematización inicial."
      },
      central: {
        title: "Desarrollo – Entrenamiento Literal",
        duration: "75 minutos",
        purpose: "Fortalecer la capacidad de ubicar datos y comprender el sentido literal.",
        stages: [
          { etapa: "1. Tipologías textuales", paginas: "p.8–9", actividad: "Mapa mental colaborativo sobre tipos de texto y sus características.", pensamiento: "Literal" },
          { etapa: "2. Rastreo de información", paginas: "p.10–11", actividad: "Lectura de infografías y noticias: subrayar datos clave (quién, cuándo, dónde).", pensamiento: "Literal" },
          { etapa: "3. Taller Diagnóstico", paginas: "p.12–14", actividad: "Resolución individual de 10 preguntas básicas tipo Saber.", pensamiento: "Literal – Inferencial básico" },
          { etapa: "4. Socialización", paginas: "NA", actividad: "Corrección cruzada del taller y justificación de respuestas.", pensamiento: "Reflexivo" }
        ],
        orientaciones: [
          "Insistir en la diferencia entre lo que dice el texto y lo que uno opina.",
          "Monitorear la identificación de elementos paratextuales.",
          "Revisar estrategias de lectura rápida (scanning)."
        ],
        strategy: "Aprendizaje basado en retos y verificación inmediata."
      },
      cierre: {
        title: "Cierre – Metacognición",
        duration: "25 minutos",
        purpose: "Reflexionar sobre las propias habilidades lectoras.",
        activities: [
          "Encuesta de autoevaluación: Mis fortalezas y debilidades lectoras.",
          "Construcción del 'Decálogo del buen lector'.",
          "Registro de desempeño inicial en Edusia."
        ],
        strategy: "Reflexión metacognitiva."
      }
    },
    evidencias: [
      "Taller Diagnóstico (p.12–14)",
      "Mapa mental de tipologías",
      "Encuesta de autoevaluación",
      "Registro en Edusia"
    ],
    observaciones: {
      obs: "El grupo se muestra participativo. Se evidencian falencias en vocabulario contextual.",
      acciones: [
        "Crear glosario colaborativo en las próximas sesiones.",
        "Reforzar lectura de textos discontinuos.",
        "Asignar lectura de actualidad semanal."
      ]
    },
    reflexion: "El diagnóstico confirma la necesidad de fortalecer el nivel literal antes de avanzar a inferencias complejas. La motivación inicial fue clave."
  },
  {
    id: 2,
    title: "Momento 2 – Análisis",
    general: {
      momento: "2 – Análisis",
      duracion: "120 minutos",
      tipo: "Saber Lab Presencial",
      evidencia: "Taller Saber Lab – Lectura Crítica, págs. 15–22"
    },
    proposito: {
      description: "Desarrollar la capacidad de análisis e interpretación lectora, reconociendo estructura del texto, relaciones entre ideas y postura del autor.",
      alineacion: "Comprender cómo se organiza la información, cómo se sustenta un argumento y cuál es la intención comunicativa."
    },
    saberes: {
      esenciales: [
        "Identificación de tesis y argumentos",
        "Reconocimiento de estructura interna (introducción, desarrollo, conclusión)",
        "Diferenciación entre afirmaciones, ejemplos y conclusiones",
        "Identificación de la postura del autor"
      ],
      competencia: "Interpretar la información de un texto reconociendo relaciones entre sus partes, recursos argumentativos e intención comunicativa.",
      desempeno: "El estudiante analiza la estructura del texto, identifica tesis, argumentos y propósito del autor, estableciendo relaciones entre ideas."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Activación del pensamiento analítico",
        duration: "20 minutos",
        purpose: "Reconocer cómo los textos tienen una estructura e intención que se pueden analizar.",
        activities: [
          "El docente escribe tres frases sobre un mismo tema en el tablero.",
          "Los estudiantes eligen cuál tiene más fuerza argumentativa y explican por qué.",
          "Discusión breve: diferencia entre opinión y argumento.",
          "Presentación del objetivo: analizar cómo se construye un texto argumentativo."
        ],
        strategy: "Aprendizaje reflexivo desde la experiencia cotidiana."
      },
      central: {
        title: "Desarrollo – Análisis con el libro Saber Lab",
        duration: "75 minutos",
        purpose: "Aplicar estrategias de análisis textual usando lecturas y talleres guiados.",
        stages: [
          { etapa: "1. Identifica la estructura", paginas: "p.15–16", actividad: "Lectura guiada de texto argumentativo. Subrayar tesis y numerar párrafos por función.", pensamiento: "Analítico" },
          { etapa: "2. Reconoce la postura del autor", paginas: "p.17–18", actividad: "Trabajo en parejas: completar tabla con postura, argumentos y evidencias.", pensamiento: "Interpretativo" },
          { etapa: "3. Profundiza comprensión", paginas: "p.19–20", actividad: "Preguntas 1–8 sobre intención, tono, propósito y relación entre ideas.", pensamiento: "Inferencial – Crítico inicial" },
          { etapa: "4. Taller Saber Lab 2", paginas: "p.21–22", actividad: "Resolución individual de 10 preguntas tipo Saber sobre estructura y postura.", pensamiento: "Inferencial – Crítico" }
        ],
        orientaciones: [
          "Explicar cómo identificar tesis y argumentos.",
          "Analizar conectores lógicos (causa, contraste, consecuencia).",
          "Modelar reconocimiento de intenciones a partir del tono."
        ],
        strategy: "Análisis estructurado, trabajo colaborativo y pensamiento crítico guiado."
      },
      cierre: {
        title: "Cierre – Consolidación del análisis",
        duration: "25 minutos",
        purpose: "Reflexionar sobre el proceso de análisis y consolidar aprendizajes.",
        activities: [
          "Socialización breve: interpretación de la postura del autor.",
          "Debate guiado: “¿Cómo podemos saber si un texto busca informar, convencer o manipular?”",
          "Reflexión individual escrita: “¿Qué señales textuales me permiten identificar la postura del autor?”",
          "Registro de desempeño en Edusia por niveles: Literal, Inferencial, Crítico."
        ],
        strategy: "Evaluación formativa y metacognitiva."
      }
    },
    evidencias: [
      "Taller Saber Lab (p.15–22)",
      "Tabla de análisis (tesis, argumentos, evidencias)",
      "Reflexión escrita individual",
      "Registro de desempeño en Edusia"
    ],
    observaciones: {
      obs: "El grupo comprendió la estructura argumentativa, pero algunos confunden ejemplos con argumentos.",
      acciones: [
        "En el Momento 3 se aplicarán conceptos para evaluar validez de argumentos.",
        "Ejercicios adicionales en plataforma sobre conectores y funciones discursivas.",
        "Mini taller de refuerzo para estudiantes con desempeño literal."
      ]
    },
    reflexion: "El análisis permitió que los estudiantes pasaran de leer para entender a leer para descubrir cómo piensan los autores. Se consolidaron las bases del pensamiento crítico."
  },
  {
    id: 3,
    title: "Momento 3 – Aplicación",
    general: {
      momento: "3 – Aplicación",
      duracion: "120 minutos",
      tipo: "Mídate con Educate (Presencial)",
      evidencia: "Taller Saber Lab – Lectura Crítica, págs. 23–30"
    },
    proposito: {
      description: "Promover la evaluación crítica de textos mediante comparación de posturas, valoración de argumentos e identificación de sesgos discursivos.",
      alineacion: "Valorar la validez de los argumentos y emitir juicios fundamentados sobre la información leída."
    },
    saberes: {
      esenciales: [
        "Diferenciar hechos de opiniones",
        "Reconocer estrategias argumentativas (razón, emoción, autoridad)",
        "Evaluar pertinencia y solidez de argumentos",
        "Comparar textos con posturas opuestas"
      ],
      competencia: "Evaluar la validez y coherencia de argumentos en textos diversos, estableciendo comparaciones y juicios críticos.",
      desempeno: "El estudiante analiza críticamente dos textos, identifica tipos de argumentos, evalúa su validez y construye una posición fundamentada."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Despierta el pensamiento evaluativo",
        duration: "20 minutos",
        purpose: "Activar el razonamiento crítico y la comparación de ideas.",
        activities: [
          "Proyección de dos frases contrapuestas (ej. redes sociales).",
          "Debate en grupos pequeños: ¿cuál tiene argumentos más sólidos?",
          "Reflexión colectiva: “¿Qué hace que un argumento sea válido?”",
          "Presentación del objetivo: evaluar calidad de argumentos y comparar perspectivas."
        ],
        strategy: "Aprendizaje experiencial y pensamiento crítico guiado."
      },
      central: {
        title: "Desarrollo – Trabajo con el libro Saber Lab",
        duration: "75 minutos",
        purpose: "Aplicar estrategias de análisis y evaluación en textos con diferentes posturas.",
        stages: [
          { etapa: "1. Compara posturas", paginas: "p.23–24", actividad: "Lectura guiada de dos textos con opiniones opuestas. Identificar tesis de cada autor.", pensamiento: "Analítico" },
          { etapa: "2. Evalúa argumentos", paginas: "p.25–26", actividad: "En parejas: clasificar argumentos por tipo (lógico, emocional, ejemplos, autoridad).", pensamiento: "Evaluativo" },
          { etapa: "3. Reconoce falacias y sesgos", paginas: "p.27–28", actividad: "Identificación grupal de expresiones subjetivas, exageraciones o afirmaciones sin evidencia.", pensamiento: "Crítico" },
          { etapa: "4. Taller Saber Lab 3", paginas: "p.29–30", actividad: "Resolución individual de 10 preguntas tipo Saber sobre validez de argumentos.", pensamiento: "Inferencial – Crítico" }
        ],
        orientaciones: [
          "Guiar lectura destacando cómo cada autor sustenta su postura.",
          "Promover análisis de recursos retóricos y emocionales.",
          "Acompañar resolución del taller con justificación de respuestas."
        ],
        strategy: "Aprendizaje colaborativo y pensamiento argumentativo en acción."
      },
      cierre: {
        title: "Cierre – Integración y reflexión",
        duration: "25 minutos",
        purpose: "Consolidar la habilidad de evaluación crítica y formular juicios propios.",
        activities: [
          "Socialización de conclusiones: ¿qué texto fue más convincente y por qué?",
          "Debate dirigido: “¿Es posible estar en desacuerdo pero reconocer validez de argumentos?”",
          "Reflexión individual escrita: “¿Qué aprendí sobre cómo identificar un argumento sólido?”",
          "Registro de desempeño en Edusia por niveles: Literal, Inferencial, Crítico."
        ],
        strategy: "Evaluación reflexiva y diálogo formativo."
      }
    },
    evidencias: [
      "Taller Saber Lab (p.23–30)",
      "Tabla comparativa de argumentos",
      "Reflexión escrita individual",
      "Registro de desempeño en Edusia"
    ],
    observaciones: {
      obs: "Avances en identificación de tipos de argumentos. Dificultad en detección de falacias.",
      acciones: [
        "En el Momento 4: producir textos argumentativos propios.",
        "Reforzar identificación de falacias con ejemplos visuales y ejercicios cortos.",
        "Lectura adicional para práctica autónoma."
      ]
    },
    reflexion: "Los estudiantes transitaron hacia un pensamiento crítico autónomo: no solo identifican información, sino que la cuestionan y evalúan. La lectura se convirtió en espacio de análisis y juicio razonado."
  },
  {
    id: 4,
    title: "Momento 4 – Integración",
    general: {
      momento: "4 – Integración",
      duracion: "120 minutos",
      tipo: "Clase Plataforma / Integración Presencial",
      evidencia: "Taller Saber Lab (p.31–38) + Texto argumentativo individual"
    },
    proposito: {
      description: "Integrar competencias de lectura crítica mediante la producción de un texto argumentativo que exprese una postura personal sustentada en evidencia.",
      alineacion: "Evaluar, argumentar y comunicar juicios críticos fundamentados con autonomía y pensamiento reflexivo."
    },
    saberes: {
      esenciales: [
        "Estructura del texto argumentativo (tesis, argumentos, conclusión)",
        "Uso de conectores lógicos y cohesión textual",
        "Relación entre lectura crítica y escritura reflexiva",
        "Sustentar posturas propias con base en información leída"
      ],
      competencia: "Comunicar interpretaciones y valoraciones personales sustentadas en el análisis crítico de textos o situaciones.",
      desempeno: "El estudiante produce un texto argumentativo claro, coherente y sustentado, demostrando comprensión profunda y juicio crítico."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Activación y contextualización",
        duration: "20 minutos",
        purpose: "Conectar la lectura con la producción de pensamiento propio.",
        activities: [
          "Proyección de pregunta detonante: “¿La tecnología acerca o aleja a las personas?”",
          "Lectura en voz alta de dos textos con posturas opuestas (p.32).",
          "Plenaria: comentar cuál convence más y por qué.",
          "Presentación del objetivo: escribir un texto argumentativo con postura personal."
        ],
        strategy: "Aprendizaje situado y diálogo crítico."
      },
      central: {
        title: "Desarrollo – Producción guiada con el libro Saber Lab",
        duration: "75 minutos",
        purpose: "Producir un texto argumentativo aplicando saberes de lectura crítica.",
        stages: [
          { etapa: "1. Planifica tu texto", paginas: "p.33–34", actividad: "En parejas: elaborar esquema de escritura (tema, tesis, argumentos, conclusión).", pensamiento: "Reflexivo – Crítico" },
          { etapa: "2. Escribe y argumenta", paginas: "p.35–36", actividad: "Redacción individual de texto argumentativo (mín. 15 líneas) con al menos dos argumentos sustentados.", pensamiento: "Productivo – Crítico" },
          { etapa: "3. Revisa y fortalece", paginas: "p.37", actividad: "Revisión por pares con rúbrica del libro (claridad, coherencia, evidencia).", pensamiento: "Metacognitivo" },
          { etapa: "4. Taller Saber Lab 4", paginas: "p.38", actividad: "Resolución individual de 10 preguntas tipo Saber sobre integración y producción crítica.", pensamiento: "Evaluativo" }
        ],
        orientaciones: [
          "Guiar construcción de tesis y uso de conectores.",
          "Ofrecer ejemplos de argumentos sólidos y débiles.",
          "Supervisar escritura para orientar cohesión y claridad."
        ],
        strategy: "Producción guiada y evaluación cooperativa."
      },
      cierre: {
        title: "Cierre – Socialización y reflexión",
        duration: "25 minutos",
        purpose: "Consolidar el aprendizaje y reconocer el valor de expresar ideas críticas.",
        activities: [
          "Lectura voluntaria de textos escritos por estudiantes.",
          "Retroalimentación colectiva: “¿Qué estrategias hicieron más convincentes los argumentos?”",
          "Reflexión final escrita: “¿Qué aprendí sobre cómo expresar mis ideas de forma crítica?”",
          "Registro en Edusia por niveles: Literal, Inferencial, Crítico."
        ],
        strategy: "Cierre reflexivo y evaluación con sentido."
      }
    },
    evidencias: [
      "Texto argumentativo individual (p.33–36)",
      "Rúbrica de revisión por pares (p.37)",
      "Taller Saber Lab (p.38)",
      "Registro de desempeño y reflexión final en Edusia"
    ],
    observaciones: {
      obs: "Capacidad para formular tesis y argumentar con coherencia. Algunos textos necesitan fortalecer conclusiones y conexión entre ideas.",
      acciones: [
        "Continuar con ejercicios de redacción crítica en plataforma.",
        "Integrar con áreas afines (Filosofía, Sociales, Ética).",
        "Revisión individual con retroalimentación escrita."
      ]
    },
    reflexion: "El Momento 4 es la culminación del proceso Saber Lab. La lectura crítica se transformó en escritura reflexiva. Los estudiantes demostraron autonomía y pensamiento crítico al construir argumentos propios, validando el enfoque por competencias."
  }
];

const matematicasPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Numérico y Variacional",
    general: {
      momento: "1 – Numérico y Variacional",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Ejercicios del Libro Saber Lab, págs. 256–274"
    },
    proposito: {
      description: "Fortalecer el razonamiento cuantitativo y la modelación algebraica mediante el análisis de números racionales, porcentajes e interpretación de funciones en contextos cotidianos.",
      alineacion: "Interpretación, Formulación y Argumentación sobre números racionales y funciones."
    },
    saberes: {
      esenciales: [
        "Manejo de números racionales y porcentajes",
        "Interpretación de expresiones algebraicas",
        "Análisis gráfico de funciones (crecimiento, mínimos)"
      ],
      competencia: "Modelar situaciones de cambio usando funciones y resolver problemas con porcentajes.",
      desempeno: "El estudiante modela situaciones de cambio, resuelve problemas con porcentajes y justifica sus procedimientos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Activación y Contexto",
        duration: "20 minutos",
        purpose: "Conectar pensamiento variacional con situaciones reales.",
        activities: [
          "Presentación del Momento 1 (pág. 256).",
          "Dinámica 'El precio justo' (cálculo mental de IVA).",
          "Pregunta detonante: '¿Todo cambio en la vida es una línea recta?'"
        ],
        strategy: "Activación y contextualización."
      },
      central: {
        title: "Desarrollo – Profundización con Libro",
        duration: "75 minutos",
        purpose: "Desarrollar contenidos con práctica guiada del Libro Saber Lab.",
        stages: [
          { etapa: "1. Números y Operaciones", paginas: "258–262", actividad: "Repaso racionales/porcentajes. Píldoras 1 y 2. Lectura gráfico barras.", pensamiento: "Formulación" },
          { etapa: "2. Lenguaje Algebraico", paginas: "263–264", actividad: "Traducción a matemáticas. Píldora 5 (Huerto rectangular).", pensamiento: "Interpretación" },
          { etapa: "3. Funciones en Acción", paginas: "264–266", actividad: "Funciones lineales vs cuadráticas. Puntos notables.", pensamiento: "Interpretación" },
          { etapa: "4. Taller Práctico", paginas: "269–271", actividad: "Problemas: Baldosas (argumentación) y Bacterias (dominio/rango).", pensamiento: "Argumentación" }
        ],
        orientaciones: [
          "Representar funciones en tablero para analizar variaciones.",
          "Solicitar justificación verbal y escrita en problema de baldosas."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Evaluar nivel de comprensión y promover reflexión.",
        activities: [
          "Socialización Taller 'Mídete' (p.272).",
          "Semáforo del Aprendizaje (Verde: porcentajes, Amarillo: ecuaciones, Rojo: funciones complejas).",
          "Frase ADN: 'Las matemáticas son el lenguaje de los cambios'."
        ],
        strategy: "Cierre reflexivo."
      }
    },
    evidencias: [
      "Desarrollo de píldoras (págs. 262–263)",
      "Justificación problema baldosas (p.269)",
      "Diferenciación funciones lineales/cuadráticas"
    ],
    observaciones: {
      obs: "Se evidenció confusión entre función lineal y afín.",
      acciones: [
        "Analizar gráficas de crecimiento de noticias.",
        "Reforzar notación científica si hay errores."
      ]
    },
    reflexion: "La sesión favoreció el tránsito de operaciones mecánicas hacia un razonamiento más analítico."
  },
  {
    id: 2,
    title: "Momento 2 – Aleatorio",
    general: {
      momento: "2 – Aleatorio",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Solución situaciones conteo y gráficas (págs. 288–292)"
    },
    proposito: {
      description: "Desarrollar habilidades para interpretar datos estadísticos, calcular probabilidades y aplicar técnicas de conteo en situaciones de incertidumbre.",
      alineacion: "Interpretación de datos, cálculo de probabilidad, justificación de tendencias."
    },
    saberes: {
      esenciales: [
        "Lectura de histogramas y diagrama de cajas",
        "Diferenciación permutación vs combinación",
        "Media, mediana, moda y probabilidad"
      ],
      competencia: "Identificar cuándo el orden importa y calcular probabilidades.",
      desempeno: "Selecciona técnica de conteo adecuada y calcula probabilidades comparando casos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – El Valor del Dato",
        duration: "20 minutos",
        purpose: "Activar conocimientos sobre azar y datos.",
        activities: [
          "Rompehielo: '¿Seguro o Imposible?' (Baloto vs Moneda).",
          "Análisis Visual Rápido: Diagrama Venn (p.277).",
          "Diferenciar intersección, unión y exclusión."
        ],
        strategy: "Activación y contextualización."
      },
      central: {
        title: "Desarrollo – Profundización Técnica",
        duration: "75 minutos",
        purpose: "Dominar herramientas estadísticas y conteo.",
        stages: [
          { etapa: "1. Medidas resumen", paginas: "278–280", actividad: "Tabla Promedio académico. Calcular Media Ponderada.", pensamiento: "Interpretación" },
          { etapa: "2. Visualización", paginas: "281–284", actividad: "Diagrama Cajas y Bigotes (cuartiles, dispersión).", pensamiento: "Interpretación" },
          { etapa: "3. ¿Importa el orden?", paginas: "286", actividad: "Esquema Permutación vs Combinación (clave vs ensalada).", pensamiento: "Formulación" },
          { etapa: "4. Probabilidad", paginas: "287–288", actividad: "Ejercicio Bolas Rojas/Negras/Blancas. Justificación.", pensamiento: "Argumentación" }
        ],
        orientaciones: [
          "Usar paradoja del cumpleaños (p.287).",
          "Enfatizar: Seleccionar grupo = Combinación; Asignar cargos = Permutación."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Evaluación y Síntesis",
        duration: "25 minutos",
        purpose: "Valorar apropiación conceptual.",
        activities: [
          "Taller 'Mídete' (p.291): Mediana con datos pares.",
          "Reto Argumentación (p.292): Probabilidad fabricantes.",
          "Recordatorio: 'Los datos no hablan solos'."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Diagrama de Venn analizado",
      "Identificación técnica conteo",
      "Respuestas justificadas taller Mídete"
    ],
    observaciones: {
      obs: "Se confunde Histograma con Diagrama de Barras.",
      acciones: [
        "Dedicar 10 min a construir Diagrama Cajas y Bigotes con datos del curso."
      ]
    },
    reflexion: "El pensamiento aleatorio se volvió accesible mediante juegos de azar. Diferenciar Combinación/Permutación requiere más práctica."
  },
  {
    id: 3,
    title: "Momento 3 – Geométrico y Métrico",
    general: {
      momento: "3 – Geométrico - Métrico",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Problemas Tales, Pitágoras y transformaciones (p. 311–316)"
    },
    proposito: {
      description: "Potenciar la inteligencia espacial y modelar objetos mediante teoremas geométricos, áreas, volúmenes y transformaciones en el plano.",
      alineacion: "Razonamiento espacial, análisis de formas 2D/3D y relaciones métricas."
    },
    saberes: {
      esenciales: [
        "Relaciones rectas y ángulos",
        "Teoremas Tales y Pitágoras",
        "Áreas y volúmenes (poliedros/redondos)",
        "Transformaciones rígidas"
      ],
      competencia: "Visualiza movimientos y emplea modelos geométricos para resolver distancias.",
      desempeno: "Resuelve problemas de ubicación y dimensionamiento justificando procedimientos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Visualización Espacial",
        duration: "20 minutos",
        purpose: "Activar intuición geométrica del entorno.",
        activities: [
          "Geometría en el Aula: identificar ángulos y paralelismo.",
          "Reto Visual: rotación mental de objetos.",
          "Mapa Conceptual del Momento 3 (p.293)."
        ],
        strategy: "Activación y contextualización."
      },
      central: {
        title: "Desarrollo – Profundización y Teoremas",
        duration: "75 minutos",
        purpose: "Aplicar rigurosamente propiedades geométricas.",
        stages: [
          { etapa: "1. Rectas y Ángulos", paginas: "296–297", actividad: "Identificar ángulos alternos/opuestos. Ejercicios visuales.", pensamiento: "Interpretación" },
          { etapa: "2. Cuerpos Sólidos", paginas: "298–300", actividad: "Clasificar poliedros. Comparar fórmulas prisma vs pirámide.", pensamiento: "Formulación" },
          { etapa: "3. Triángulos", paginas: "301–303", actividad: "Semejanza, Tales y Pitágoras. Ejercicio sombras.", pensamiento: "Ejecución" },
          { etapa: "4. Transformaciones", paginas: "312", actividad: "Rotación pentágono y reflexión terreno.", pensamiento: "Argumentación" }
        ],
        orientaciones: [
          "Secciones cónicas: identificación visual.",
          "Trigonometría: aclarar uso seno/coseno.",
          "Tales: ejemplo real con altura poste."
        ],
        strategy: "Profundización con guía estructurada."
      },
      cierre: {
        title: "Cierre – Reto y Consolidación",
        duration: "25 minutos",
        purpose: "Verificar comprensión y planteamiento gráfico.",
        activities: [
          "Taller 'Mídete' (p.314): Problema cables y muros (Tales).",
          "Análisis (p.316): Parábola en arco de flores.",
          "Reflexión: 'El dibujo es la mitad de la solución'."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Esquemas gráficos Tales/Pitágoras",
      "Resolución transformaciones plano",
      "Uso fórmulas volumen"
    ],
    observaciones: {
      obs: "Olvidan que volumen conos/pirámides divide por 3. Confusión rotación/reflexión.",
      acciones: [
        "Traer linterna para demostrar secciones cónicas.",
        "Mini-taller transformaciones con papel cuadriculado."
      ]
    },
    reflexion: "El enfoque visual mejoró la comprensión. El uso de cuadrículas facilitó el análisis de transformaciones."
  },
  {
    id: 4,
    title: "Momento 4 – Razonamiento Cuantitativo",
    general: {
      momento: "4 – Razonamiento Cuantitativo",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Problemas financieros, áreas y lectura crítica (p. 320–324)"
    },
    proposito: {
      description: "Fortalecer la capacidad para aplicar herramientas matemáticas (porcentajes, conversiones, tablas) en la solución de problemas cotidianos y financieros.",
      alineacion: "Interpretación datos no tradicionales, formulación estrategias, argumentación con evidencia."
    },
    saberes: {
      esenciales: [
        "Porcentajes, descuentos, comisiones",
        "Conversión unidades",
        "Lectura gráficos mixtos",
        "Estimación áreas"
      ],
      competencia: "Identifica datos relevantes y aplica procedimientos numéricos/geométricos para justificar decisiones.",
      desempeno: "Interpreta información cuantitativa y justifica decisiones con claridad."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Matemáticas para la Vida",
        duration: "20 minutos",
        purpose: "Conectar razonamiento con uso cotidiano.",
        activities: [
          "Análisis Caso (p.317): Porcentaje no es número real sin total.",
          "Glosario Activo (Razón, Proporción, Regla de Tres).",
          "Reto mental: Descuentos sucesivos (20% + 10% != 30%)."
        ],
        strategy: "Activación conceptual."
      },
      central: {
        title: "Desarrollo – Resolución Problemas Reales",
        duration: "75 minutos",
        purpose: "Trabajar problemas de contexto cotidiano.",
        stages: [
          { etapa: "1. Finanzas y Redes", paginas: "320", actividad: "Comisiones pirámide. Porcentajes encadenados.", pensamiento: "Formulación" },
          { etapa: "2. Economía/Geometría", paginas: "321", actividad: "Tabla dólar. Área sombreada (cuadrado - círculo).", pensamiento: "Interpretación" },
          { etapa: "3. Tablas Especializadas", paginas: "322", actividad: "Caso 'El Buzo'. Manejo tiempos/profundidad.", pensamiento: "Interpretación" },
          { etapa: "4. Rutas Óptimas", paginas: "323", actividad: "Luisa en cuadrícula. Conteo rutas posibles.", pensamiento: "Formulación" }
        ],
        orientaciones: [
          "Hexágono = 6 triángulos equiláteros.",
          "Finanzas: diferencia compra/venta.",
          "Tablas: leer estructura completa, no números aislados."
        ],
        strategy: "Profundización con resolución comentada."
      },
      cierre: {
        title: "Cierre – Evaluación Competencias",
        duration: "25 minutos",
        purpose: "Integrar aprendizajes y evaluar comprensión.",
        activities: [
          "Taller Final 'Mídete' (p.324): Gráfica transporte.",
          "Estimar visualmente 25% sin datos exactos.",
          "Metacognición: ¿Qué datos eran suficientes?"
        ],
        strategy: "Consolidación y transferencia."
      }
    },
    evidencias: [
      "Cálculo comisiones",
      "Interpretación tabla buzo",
      "Justificación área sombreada",
      "Estrategia rutas cuadrícula"
    ],
    observaciones: {
      obs: "Uso indiscriminado regla de tres (directa vs inversa). Dificultad tablas complejas.",
      acciones: [
        "Reforzar ejercicios suficiencia de datos.",
        "Más ejemplos tablas no convencionales.",
        "Microtaller conversión unidades."
      ]
    },
    reflexion: "Alta participación por cercanía de temas. Dificultad en coherencia de unidades geométricas."
  }
];

const biologiaPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Componente Celular",
    general: {
      momento: "1 – Componente Celular",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Análisis de gráficas de actividad enzimática y fotosíntesis (Págs. 76–79)"
    },
    proposito: {
      description: "Comprender la célula como la unidad estructural y funcional de los seres vivos, analizando las diferencias entre tipos celulares, biomoléculas y procesos metabólicos clave.",
      alineacion: "Uso comprensivo del conocimiento científico, Explicación de fenómenos. Estructura celular, transporte, metabolismo y genética."
    },
    saberes: {
      esenciales: [
        "Diferenciación celular (Procariota vs. Eucariota)",
        "Biomoléculas (Carbohidratos, lípidos, proteínas, ácidos nucleicos)",
        "Procesos: Transporte, fotosíntesis, respiración, división celular",
        "Síntesis de proteínas (ADN → ARN → Proteína)"
      ],
      competencia: "Identificar organelos, interpretar gráficas de reacción enzimática y explicar transporte de membrana.",
      desempeno: "El estudiante interpreta modelos celulares y predice el comportamiento de procesos metabólicos ante cambios en variables."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – El mundo invisible",
        duration: "20 minutos",
        purpose: "Conectar la teoría celular con problemas de salud y biotecnología.",
        activities: [
          "Pregunta Retadora: ¿Cómo funcionan los antibióticos? (Ataque celular vs virus).",
          "Activación: Lluvia de ideas 'Si la célula fuera una fábrica' (director, energía, muros)."
        ],
        strategy: "Contextualización y activación."
      },
      central: {
        title: "Desarrollo – Profundización Molecular",
        duration: "75 minutos",
        purpose: "Entender los mecanismos de la vida usando los esquemas del libro.",
        stages: [
          { etapa: "1. Los ladrillos de la vida", paginas: "p.70–71", actividad: "Analizar esquemas biomoléculas. Diferenciar función energética vs. estructural. Gráfica Enzimas.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Tipos de Células", paginas: "p.72", actividad: "Diagrama flujo Procariota vs. Eucariota. Ejemplo Pregunta Tipo Saber (p.75).", pensamiento: "Uso comprensivo" },
          { etapa: "3. Procesos Vitales", paginas: "p.73–74", actividad: "Explicar transporte (ósmosis). Contrastar fotosíntesis y respiración.", pensamiento: "Explicación" },
          { etapa: "4. El Código y la División", paginas: "p.75", actividad: "Esquema ADN → Proteína y fases de mitosis. Mitosis vs. Meiosis.", pensamiento: "Uso comprensivo" }
        ],
        orientaciones: [
          "Enzimas: Modelo 'llave-cerradura', especificidad.",
          "Transporte: Ejemplo 'salar una lechuga' para explicar medio hipertónico."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Indagación y Gráficas",
        duration: "25 minutos",
        purpose: "Evaluar capacidad de análisis experimental e interpretación de gráficas.",
        activities: [
          "Taller 'Mídete' (p.78-79): Gráfica de Fotosíntesis (saturación por luz).",
          "Experimento Virtual: Elodea y embudo (producción O₂, efecto de la luz)."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Identificación organelos Procariota vs. Eucariota",
      "Respuestas justificadas sobre enzimas y fotosíntesis",
      "Diferenciación transporte pasivo y activo"
    ],
    observaciones: {
      obs: "Es común creer que las plantas solo hacen fotosíntesis y no respiran.",
      acciones: [
        "Aclarar que las plantas respiran día y noche.",
        "Reforzar concepto de pH y temperatura en actividad enzimática."
      ]
    },
    reflexion: "Los diagramas de flujo facilitaron la clasificación celular. El análisis de gráficas de fotosíntesis requirió más tiempo."
  },
  {
    id: 2,
    title: "Momento 2 – Componente Organísmico",
    general: {
      momento: "2 – Componente Organísmico",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Resolución de problemas sobre sistemas y análisis de gráficas fisiológicas (Págs. 91–96)"
    },
    proposito: {
      description: "Analizar la jerarquía de la vida y procesos fisiológicos para la homeostasis, mecanismos de herencia y evolución.",
      alineacion: "Uso comprensivo, Explicación de fenómenos e Indagación. Sistemas, homeostasis, leyes de Mendel y evolución."
    },
    saberes: {
      esenciales: [
        "Niveles de organización (Célula → Sistema)",
        "Fisiología humana (Cardiorrespiratorio, Neuroendocrino)",
        "Homeostasis y regulación",
        "Genética (Genotipo/Fenotipo) y Evolución"
      ],
      competencia: "Explicar frecuencia cardiaca, interpretar gráficos fisiológicos y clasificar organismos.",
      desempeno: "El estudiante explica cómo los sistemas trabajan en conjunto y predice resultados genéticos o evolutivos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Del caos al orden",
        duration: "20 minutos",
        purpose: "Entender la complejidad de un organismo multicelular.",
        activities: [
          "Analogía del Edificio: Célula (ladrillo) → Tejido (pared) → Órgano (habitación).",
          "Activación Evolutiva: ¿La evolución tiene que ver con cada adaptación? (Jirafas)."
        ],
        strategy: "Contextualización y activación."
      },
      central: {
        title: "Desarrollo – Fisiología y Herencia",
        duration: "75 minutos",
        purpose: "Conectar función de órganos con supervivencia y herencia.",
        stages: [
          { etapa: "1. Diversidad de la Vida", paginas: "p.85–86", actividad: "Taxonomía Reinos. Diferenciar Fungi vs Plantae.", pensamiento: "Uso comprensivo" },
          { etapa: "2. La Máquina Humana", paginas: "p.87–90", actividad: "Sistemas Integrados (Transporte, Regulación). Analizar Homeostasis.", pensamiento: "Explicación" },
          { etapa: "3. Herencia y Evolución", paginas: "p.90–91", actividad: "Leyes de Mendel. Genotipo/Fenotipo. Selección Natural (Jirafas).", pensamiento: "Explicación" },
          { etapa: "4. Ejercicio Tipo Saber", paginas: "p.91", actividad: "Caso Escarabajos: Explicar cambio por adaptación/selección.", pensamiento: "Argumentación" }
        ],
        orientaciones: [
          "Diferenciar respiración celular vs. ventilación pulmonar.",
          "Riñón: Mucha agua = orina diluida; Poca agua = orina concentrada (ADH)."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Laboratorio de Datos",
        duration: "25 minutos",
        purpose: "Interpretar gráficas fisiológicas complejas.",
        activities: [
          "Análisis Orina (p.93): Gráfica volumen vs ADH (más ADH = menos orina).",
          "Gráfica Ritmo Cardíaco (p.96): Reposo, ejercicio, recuperación (Homeostasis)."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Clasificación correcta de organismos",
      "Explicación ruta del oxígeno",
      "Análisis preciso gráfica ritmo cardiaco"
    ],
    observaciones: {
      obs: "Confusión frecuente entre población y comunidad.",
      acciones: [
        "Aclarar conceptos poblacionales.",
        "Reforzar Feedback negativo con ejemplos de temperatura e insulina."
      ]
    },
    reflexion: "Agrupar sistemas por funciones optimizó tiempo. La gráfica de pulsaciones conectó contenido con vida cotidiana."
  },
  {
    id: 3,
    title: "Momento 3 – Componente Ecosistémico",
    general: {
      momento: "3 – Componente Ecosistémico",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Análisis de redes tróficas y ciclos biogeoquímicos (Págs. 104–107)"
    },
    proposito: {
      description: "Comprender la dinámica de los ecosistemas (flujo de energía, ciclo de materia) e interacciones para explicar el equilibrio ecológico.",
      alineacion: "Explicación de fenómenos, Uso comprensivo e Indagación. Redes tróficas, ciclos y alteraciones."
    },
    saberes: {
      esenciales: [
        "Niveles de organización ecológicos",
        "Flujo de energía (Regla del 10%)",
        "Ciclos biogeoquímicos (Agua, C, N, P)",
        "Relaciones ecológicas (Mutualismo, Competencia, etc.)"
      ],
      competencia: "Explicar efectos en red trófica, interpretar gráficas poblacionales y diferenciar hábitat/nicho.",
      desempeno: "El estudiante predice consecuencias ecológicas y analiza el rol de los ciclos biogeoquímicos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Conexiones Vitales",
        duration: "20 minutos",
        purpose: "Evidenciar interdependencia en un ecosistema.",
        activities: [
          "Imagen detonante: Planta con tierra. Conexión con Química y Física.",
          "Concepto base: Diferenciar Hábitat (lugar) vs. Nicho ecológico (función)."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Energía y Relaciones",
        duration: "75 minutos",
        purpose: "Modelar el funcionamiento de un ecosistema.",
        stages: [
          { etapa: "1. Estructura Ecosistema", paginas: "98–99", actividad: "Factores bióticos/abióticos. Pirámide Trófica (base ancha).", pensamiento: "Uso comprensivo" },
          { etapa: "2. Flujo de Energía", paginas: "100", actividad: "Cadena trófica simple. Regla del 10%.", pensamiento: "Explicación" },
          { etapa: "3. Ciclos de la Materia", paginas: "101–103", actividad: "Ciclos Agua, C, N. Rol bacterias fijadoras.", pensamiento: "Uso comprensivo" },
          { etapa: "4. Relaciones Especies", paginas: "101", actividad: "Análisis mutualismo, parasitismo, comensalismo, competencia.", pensamiento: "Explicación" }
        ],
        orientaciones: [
          "Ejemplo tiburón blanco para cascadas tróficas.",
          "Nitrógeno: Bacterias lo vuelven útil para las plantas."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Simulación de Impacto",
        duration: "25 minutos",
        purpose: "Aplicar indagación interpretando gráficas.",
        activities: [
          "Red Trófica (p.104): Identificar niveles. ¿Quién recibe menos energía?",
          "Gráfica Poblaciones (p.106): Liebres Canadá. Factores limitantes.",
          "Cambio Climático (p.106): Curva de Keeling (CO₂)."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Identificación productores/consumidores",
      "Diferenciación relaciones ecológicas",
      "Análisis gráfica CO₂ y temperatura"
    ],
    observaciones: {
      obs: "Confunden flujo de energía (unidireccional) con ciclaje de materia (circular).",
      acciones: [
        "Reforzar diferencia conceptual.",
        "Solicitar noticia ambiental reciente para relacionar con ciclos."
      ]
    },
    reflexion: "Análisis de interacciones generó participación. Lectura Curva Keeling fortaleció competencia de Indagación."
  },
  {
    id: 4,
    title: "Momento 4 – Ciencia, Tecnología y Sociedad",
    general: {
      momento: "4 – CTS",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Interpretación de gráficas de cambio climático y casos salud pública (Págs. 114–118)"
    },
    proposito: {
      description: "Relacionar conceptos biológicos con fenómenos reales (clima, contaminación, salud) para argumentar soluciones sostenibles.",
      alineacion: "Explicación de fenómenos, Uso comprensivo e Indagación. Energías, cambio climático, biotecnología."
    },
    saberes: {
      esenciales: [
        "Energías renovables/no renovables",
        "Efecto invernadero vs. Calentamiento global",
        "Biotecnología y Salud (OGM, resistencia bacteriana)",
        "Residuos y contaminación"
      ],
      competencia: "Explicar resistencia bacteriana, proyectar temperaturas y evaluar biotecnología.",
      desempeno: "El estudiante analiza información científica y argumenta soluciones éticas a problemas ambientales/salud."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – El Planeta en Juego",
        duration: "20 minutos",
        purpose: "Relacionar conocimiento biológico con decisiones humanas.",
        activities: [
          "Debate: Plásticos y bioplásticos. ¿Es viable dejar de producir plástico?",
          "Aclaración: Invernadero (natural) vs Calentamiento Global (humano)."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Tecnología y Ambiente",
        duration: "75 minutos",
        purpose: "Analizar impacto tecnológico en ambiente y salud.",
        stages: [
          { etapa: "1. Matriz Energética", paginas: "p.109", actividad: "Renovables vs No renovables. Impacto hidroeléctricas.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Biotecnología", paginas: "p.110–111", actividad: "Insulina, OGM. Debate transgénicos.", pensamiento: "Explicación" },
          { etapa: "3. Salud Pública", paginas: "p.110", actividad: "Salud mental, estilos de vida.", pensamiento: "Uso comprensivo" },
          { etapa: "4. Contaminación", paginas: "p.112", actividad: "Clasificación residuos. Biorremediación.", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Resistencia bacteriana: Halos de inhibición. ¿Por qué dejan de funcionar?",
          "VIH: Linfocitos T y sistema inmune."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Análisis Crítico de Datos",
        duration: "25 minutos",
        purpose: "Fortalecer indagación con datos reales.",
        activities: [
          "Cambio Climático (p.114): Gráfica temperaturas y gases.",
          "Antibióticos (p.115): Relación consumo-resistencia.",
          "Impacto alimentario (p.117): Uso tierra y biodiversidad."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Interpretación gráficas calentamiento global",
      "Análisis pruebas sensibilidad bacteriana",
      "Argumentación bioplásticos"
    ],
    observaciones: {
      obs: "Energía nuclear no emite CO2. Vapor torres es agua, no humo. Dificultad ejes gráficas.",
      acciones: [
        "Mini-simulacro 5 preguntas combinando momentos.",
        "Boletín tips interpretación gráficas ICFES."
      ]
    },
    reflexion: "Integró CTS con mirada crítica. Gráficas permitieron argumentar con datos. Temas generaron discusión profunda."
  }
];

const quimicaPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Aspectos Analíticos",
    general: {
      momento: "1 – Aspectos Analíticos de Sustancias",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Configuraciones electrónicas y clasificación de enlaces químicos (Págs. 133–137)"
    },
    proposito: {
      description: "Comprender la estructura interna de la materia a partir del comportamiento de los electrones, las propiedades periódicas y los tipos de enlace, para predecir la formación de compuestos y analizarlos.",
      alineacion: "Uso comprensivo del conocimiento científico (estructura atómica) y Explicación de fenómenos (interacciones entre átomos)."
    },
    saberes: {
      esenciales: [
        "Átomo: protones, neutrones y electrones",
        "Configuración electrónica y regla del octeto",
        "Tabla periódica: electronegatividad, radio atómico, energía de ionización",
        "Enlaces iónicos, covalentes y polares",
        "Nomenclatura inorgánica y cambios de estado"
      ],
      competencia: "Relacionar configuración con propiedades, determinar tipo de enlace según electronegatividad e interpretar diagramas de fases.",
      desempeno: "El estudiante explica la formación de compuestos químicos a partir de la configuración electrónica y las propiedades periódicas."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Lo que no vemos",
        duration: "20 minutos",
        purpose: "Introducir los conceptos fundamentales de la materia mediante situaciones reales.",
        activities: [
          "Fenómenos cotidianos (p.120): Hielo seco y sublimación.",
          "Diferenciar Propiedades Intrínsecas vs. Extrínsecas.",
          "Conexión: Los estados y cambios dependen de la estructura atómica."
        ],
        strategy: "Activación y contextualización."
      },
      central: {
        title: "Desarrollo – Arquitectura Atómica",
        duration: "75 minutos",
        purpose: "Comprender la estructura atómica y cómo esta determina la unión química.",
        stages: [
          { etapa: "1. El Átomo y Configuración", paginas: "p.123-124", actividad: "Realizar configuraciones de C y Cl. Diagrama Moeller. Electrones valencia.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Tabla Periódica", paginas: "p.125", actividad: "Tendencias: electronegatividad, radio, energía. Regla F (más EN) vs Fr (menos EN).", pensamiento: "Explicación" },
          { etapa: "3. Enlaces Químicos", paginas: "p.126-127", actividad: "Clasificar enlaces por EN (NaCl iónico, CO₂ covalente). Robo vs compartir.", pensamiento: "Explicación" },
          { etapa: "4. Nomenclatura Express", paginas: "p.128-129", actividad: "Diagrama flujo para nombrar. Identificar óxidos, ácidos, bases, sales.", pensamiento: "Uso comprensivo" }
        ],
        orientaciones: [
          "Balanceo (p.130): Metales → No metales → H → O.",
          "Nomenclatura: Método cruce de valencias (Al₂O₃).",
          "Reforzar Electronegatividad para diferenciar enlaces."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Evaluación Práctica",
        duration: "25 minutos",
        purpose: "Validar comprensiones mediante ejercicios diagnósticos tipo Saber.",
        activities: [
          "Estructura Atómica (p.133): Identificar número atómico.",
          "Cambios de Fase (p.134): Interpretar mesetas fusión/ebullición.",
          "Nomenclatura (p.135): Clasificar sustancias (NaHCO₃)."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Configuración electrónica correcta",
      "Clasificación adecuada de enlaces",
      "Lectura precisa de curvas de fase",
      "Identificación de compuestos básicos"
    ],
    observaciones: {
      obs: "La nomenclatura genera confusión; priorizar Tradicional y Stock. Estudiantes memorizan sin razonar.",
      acciones: [
        "Traer tabla periódica visual grande.",
        "Reforzar ejercicios rápidos de electronegatividad."
      ]
    },
    reflexion: "Conexión estructura-enlace mediante analogías fue efectiva. Diagrama de flujo de nomenclatura redujo carga memorística."
  },
  {
    id: 2,
    title: "Momento 2 – Aspectos Fisicoquímicos",
    general: {
      momento: "2 – Aspectos Fisicoquímicos",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Resolución de problemas de leyes de gases y análisis de gráficas de energía de reacción (Págs. 147–150)"
    },
    proposito: {
      description: "Analizar las transformaciones de la materia desde una perspectiva energética y cinética, aplicando leyes de gases y termodinámica para explicar equilibrio y reacciones redox.",
      alineacion: "Explicación de fenómenos (gases), Uso comprensivo (balanceo) e Indagación (termodinámica)."
    },
    saberes: {
      esenciales: [
        "Balanceo de ecuaciones químicas (tanteo y redox)",
        "Gases ideales: PV=nRT y leyes parciales",
        "Termodinámica: ΔH en reacciones exo/endotérmicas",
        "Cinética química: energía de activación"
      ],
      competencia: "Relacionar presión-volumen, interpretar perfiles energéticos e identificar agentes redox.",
      desempeno: "El estudiante predice efectos en gases y balancea ecuaciones reconociendo procesos redox."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – La Química del Movimiento",
        duration: "20 minutos",
        purpose: "Reconocer la energía como eje central de los procesos químicos.",
        activities: [
          "Píldora 4 (p.138): Combustión y conservación de masa.",
          "Experimento mental 'Globo en la nevera': Relación T y V (Charles)."
        ],
        strategy: "Activación conceptual."
      },
      central: {
        title: "Desarrollo – Gases y Energía",
        duration: "75 minutos",
        purpose: "Aplicar leyes fisicoquímicas mediante interpretación de datos.",
        stages: [
          { etapa: "1. Balanceo de ecuaciones", paginas: "p.139–140", actividad: "Tanteo y Redox. Línea numérica oxidación.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Leyes de los gases", paginas: "p.141–143", actividad: "Gráficas Boyle (P vs V), Charles (T vs V). Ecuación PV=nRT.", pensamiento: "Explicación" },
          { etapa: "3. Termodinámica", paginas: "p.144", actividad: "Diferenciar Exo (ΔH<0) y Endo (ΔH>0). Análisis perfiles.", pensamiento: "Indagación" },
          { etapa: "4. Entropía", paginas: "p.145", actividad: "Comparar orden/desorden (Sólido vs Gas).", pensamiento: "Explicación" }
        ],
        orientaciones: [
          "Redox: 'El que se reduce, gana e⁻'.",
          "Gases: Temperatura siempre en Kelvin.",
          "Catalizador reduce energía activación, no cambia ΔH."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Aplicación Prueba Saber",
        duration: "25 minutos",
        purpose: "Resolver problemas tipo Saber 11 interpretando datos.",
        activities: [
          "Gráfica Gases (p.147): Identificar Ley de Boyle.",
          "Energía Reacción (p.147): Análisis perfil exotérmico.",
          "Tabla Datos P vs V (p.150): Comprobar relación inversa."
        ],
        strategy: "Consolidación y metacognición."
      }
    },
    evidencias: [
      "Identificación agente oxidante/reductor",
      "Interpretación relaciones variables gaseosas",
      "Lectura de perfiles energéticos (exo/endo)"
    ],
    observaciones: {
      obs: "Confunden catalizador con reactivo. Errores al no convertir °C a K.",
      acciones: [
        "Mini-taller conversión C → K.",
        "Practicar detección redox rápida con flechas y cargas."
      ]
    },
    reflexion: "Gráficos de émbolo facilitaron comprensión P-V. Visualización de perfiles aclaró exo/endotérmica. Fortalecer razonamiento proporcional."
  },
  {
    id: 3,
    title: "Momento 3 – Mezclas y Soluciones",
    general: {
      momento: "3 – Aspectos Fisicoquímicos de las Mezclas",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Interpretación de curvas de solubilidad, métodos de separación y cálculos de concentración (Págs. 158–162)"
    },
    proposito: {
      description: "Analizar mezclas mediante selección de métodos de separación, interpretación de gráficas de solubilidad y cálculo de concentraciones.",
      alineacion: "Indagación (separación), Explicación (solubilidad) y Uso comprensivo (concentración)."
    },
    saberes: {
      esenciales: [
        "Clasificación de mezclas",
        "Técnicas de separación (densidad, ebullición)",
        "Solubilidad (saturada, insaturada)",
        "Concentración (%p/p, M, N) y Propiedades coligativas"
      ],
      competencia: "Seleccionar método de separación, relacionar solubilidad con temperatura y calcular concentraciones.",
      desempeno: "Evalúa propiedades para separar componentes e interpreta gráficas de solubilidad."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – ¿Puro o mezclado?",
        duration: "20 minutos",
        purpose: "Identificar diferencias entre sustancias puras y mezclas.",
        activities: [
          "Reto visual (p.153): Clasificar elementos/compuestos/mezclas.",
          "Pregunta: ¿El aire es elemento, compuesto o mezcla?",
          "Caso café y azúcar: Homogénea vs sobresaturación."
        ],
        strategy: "Activación de saberes."
      },
      central: {
        title: "Desarrollo – Profundización Guiada",
        duration: "75 minutos",
        purpose: "Aplicar conceptos de separación y concentración.",
        stages: [
          { etapa: "1. Métodos de Separación", paginas: "p.154–156", actividad: "Destilación, filtración, decantación. Ej: arena, sal, agua.", pensamiento: "Indagación" },
          { etapa: "2. Curvas de Solubilidad", paginas: "p.155", actividad: "Lectura gráficas (KNO₃). Clasificar saturación. Sólidos vs Gases.", pensamiento: "Indagación" },
          { etapa: "3. Unidades Concentración", paginas: "p.157", actividad: "%, Molaridad, Normalidad. Preparación soluciones.", pensamiento: "Uso comprensivo" },
          { etapa: "4. Propiedades Coligativas", paginas: "p.158", actividad: "Casos cotidianos: sal en nieve, anticongelantes.", pensamiento: "Explicación" }
        ],
        orientaciones: [
          "Decantación (inmiscibles) vs Destilación (miscibles dif. ebullición).",
          "Molaridad: insistir en unidades y conversiones."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Laboratorio Mental",
        duration: "25 minutos",
        purpose: "Aplicación autónoma de conceptos.",
        activities: [
          "Gráfica solubilidad (p.159): Cálculo para saturar.",
          "Reconocimiento técnicas: Embudo decantación, destilación.",
          "Relación presión-ebullición (p.161)."
        ],
        strategy: "Aplicación autónoma."
      }
    },
    evidencias: [
      "Selección método separación adecuado",
      "Interpretación curvas solubilidad",
      "Resolución ejercicios concentración"
    ],
    observaciones: {
      obs: "Confusiones destilación/decantación. Dificultad ejes gráficas solubilidad.",
      acciones: [
        "Mini-laboratorio demostrativo separación.",
        "Repasar cálculo de moles."
      ]
    },
    reflexion: "Gráficas de solubilidad clave para indagación. Combinar visual, matemático y conceptual es vital."
  },
  {
    id: 4,
    title: "Momento 4 – Equilibrio y Orgánica",
    general: {
      momento: "4 – Equilibrio, pH y Química Orgánica",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Identificación grupos funcionales y predicción desplazamiento equilibrio (Págs. 172–176)"
    },
    proposito: {
      description: "Comprender equilibrio químico, predecir cambios (Le Chatelier), calcular pH y reconocer química del carbono y grupos funcionales.",
      alineacion: "Explicación (equilibrio), Indagación (pH) y Uso comprensivo (orgánica)."
    },
    saberes: {
      esenciales: [
        "Equilibrio químico (Kc) y Le Chatelier",
        "Ácidos, bases, pH y titulación",
        "Química orgánica: tetravalencia, hidrocarburos",
        "Grupos funcionales (alcoholes, ácidos, cetonas, etc.)"
      ],
      competencia: "Predecir cambios equilibrio, identificar punto equivalencia titulación y reconocer grupos funcionales.",
      desempeno: "Explica dirección desplazamiento equilibrio y reconoce familias orgánicas."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Equilibrio y Carbono",
        duration: "20 minutos",
        purpose: "Identificar naturaleza reversible y relevancia del carbono.",
        activities: [
          "Balanza Química (p.164): Equilibrio dinámico.",
          "Somos carbono: ADN, plásticos, vida. Tetravalencia."
        ],
        strategy: "Activación de saberes."
      },
      central: {
        title: "Desarrollo – Profundización Guiada",
        duration: "75 minutos",
        purpose: "Profundizar en equilibrio y orgánica.",
        stages: [
          { etapa: "1. Le Chatelier", paginas: "p.164–165", actividad: "Estrés químico: Presión, Temperatura, Concentración. Gráfica velocidad.", pensamiento: "Explicación" },
          { etapa: "2. pH y Titulación", paginas: "p.167–168", actividad: "Escala pH. Curva titulación (forma S), punto equivalencia.", pensamiento: "Indagación" },
          { etapa: "3. Hidrocarburos", paginas: "p.169", actividad: "Alcanos, Alquenos, Alquinos. Regla 4 enlaces.", pensamiento: "Uso comprensivo" },
          { etapa: "4. Grupos Funcionales", paginas: "p.170–171", actividad: "Identificar visualmente: Alcohol, Ácido, Cetona, Aldehído, Éster, Amina.", pensamiento: "Uso comprensivo" }
        ],
        orientaciones: [
          "Isomería: Analogía de las manos.",
          "Ácido carboxílico: C=O y OH en mismo carbono.",
          "Esterificación: Ácido + Alcohol → Éster + Agua."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Entrenamiento Saber",
        duration: "25 minutos",
        purpose: "Aplicación autónoma y entrenamiento.",
        activities: [
          "Grupos funcionales (p.172): Diferenciar aldehídos/cetonas.",
          "Desplazamiento equilibrio (p.175): Predecir efecto O2, P, T.",
          "Nomenclatura básica (p.174): Alcoholes."
        ],
        strategy: "Aplicación autónoma."
      }
    },
    evidencias: [
      "Predicción desplazamiento equilibrio",
      "Clasificación ácido/base y pH",
      "Reconocimiento grupos funcionales"
    ],
    observaciones: {
      obs: "Confusión ácidos carboxílicos vs cetonas/alcoholes. Dificultad punto equivalencia.",
      acciones: [
        "Bingo grupos funcionales.",
        "Ejercicio lectura curva titulación sin escala."
      ]
    },
    reflexion: "Abordaje visual orgánica reduce memoria. Le Chatelier entendido con analogías. Instrucción guiada efectiva."
  }
];

const fisicaPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Mecánica Clásica (Cinemática y Dinámica)",
    general: {
      momento: "1 – Mecánica Clásica",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Mecánica Clásica, págs. 186–190"
    },
    proposito: {
      description: "Fortalecer la capacidad de modelar y describir el movimiento de los cuerpos y las fuerzas que actúan sobre ellos, utilizando representaciones gráficas y principios de conservación.",
      alineacion: "Uso comprensivo del conocimiento científico y Explicación de fenómenos. Componente Mecánico."
    },
    saberes: {
      esenciales: [
        "Vectores, MRU, MRUA, Movimiento Parabólico",
        "Leyes de Newton, Torque y diagrama de cuerpo libre"
      ],
      competencia: "Comprender y usar conceptos de mecánica clásica para explicar movimientos y fuerzas.",
      desempeno: "El estudiante interpreta gráficas de movimiento, descompone vectores de fuerza y aplica las leyes de Newton."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Activación de saberes",
        duration: "20 minutos",
        purpose: "Introducir concepto de inercia y marcos de referencia.",
        activities: [
          "Pregunta detonadora: Moneda en bus que frena (Inercia).",
          "Revisión conceptual: Magnitudes escalares vs. vectoriales."
        ],
        strategy: "Discusión rápida y contextualización."
      },
      central: {
        title: "Desarrollo – Trabajo con Libro Saber Lab",
        duration: "75 minutos",
        purpose: "Aplicar conceptos de cinemática y dinámica.",
        stages: [
          { etapa: "1. Vectores y Cinemática", paginas: "p.179-182", actividad: "Gráficas posición/velocidad vs tiempo. Movimiento parabólico.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Dinámica y Fuerzas", paginas: "p.183-185", actividad: "Diagramas de Cuerpo Libre (DCL). Análisis de gráficas de movimiento.", pensamiento: "Explicación" },
          { etapa: "3. Taller Práctico", paginas: "p.186-190", actividad: "Resolución taller. Foco en gráficas y DCL (bloques/poleas).", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Fuerza es causa del cambio de movimiento, no del movimiento en sí.",
          "Énfasis en interpretación gráfica."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Retroalimentar errores comunes.",
        activities: [
          "Socialización: Torque y Tercera Ley de Newton.",
          "Reflexión: Diferenciar velocidad de aceleración en gráficas."
        ],
        strategy: "Retroalimentación inmediata."
      }
    },
    evidencias: [
      "Interpretación gráficas cinemática",
      "Diagramas de cuerpo libre correctos",
      "Aplicación leyes de Newton"
    ],
    observaciones: {
      obs: "Persisten preconcepciones aristotélicas sobre el movimiento.",
      acciones: [
        "Reforzar que fuerza neta cero implica velocidad constante o reposo."
      ]
    },
    reflexion: "El análisis gráfico es fundamental para el componente mecánico."
  },
  {
    id: 2,
    title: "Momento 2 – Mecánica Clásica (Energía y Fluidos)",
    general: {
      momento: "2 – Energía y Fluidos",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Energía y Fluidos, págs. 202–206"
    },
    proposito: {
      description: "Comprender el principio de conservación de la energía mecánica y analizar el comportamiento de los fluidos en reposo y movimiento.",
      alineacion: "Explicación de fenómenos e Indagación. Componente Mecánico."
    },
    saberes: {
      esenciales: [
        "Trabajo, Potencia, Energía Cinética y Potencial",
        "Conservación de la Energía",
        "Principio de Arquímedes y Bernoulli"
      ],
      competencia: "Establecer relaciones entre variables de estado en sistemas mecánicos y de fluidos.",
      desempeno: "El estudiante resuelve problemas de energía y predice flotabilidad o presión en fluidos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Contextualización",
        duration: "20 minutos",
        purpose: "Debatir sobre densidad y empuje.",
        activities: [
          "Pregunta: ¿Por qué flota un barco de acero?",
          "Lectura introducción y Glosario."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Trabajo con Libro Saber Lab",
        duration: "75 minutos",
        purpose: "Aplicar conservación de energía y principios de fluidos.",
        stages: [
          { etapa: "1. Energía y Trabajo", paginas: "p.193-197", actividad: "Mapa conceptual energía. Píldora 5 (Cinética). Cálculo caída libre.", pensamiento: "Explicación" },
          { etapa: "2. Mecánica de Fluidos", paginas: "p.198-201", actividad: "Pascal vs Arquímedes. Teorema Torricelli.", pensamiento: "Uso comprensivo" },
          { etapa: "3. Taller Práctico", paginas: "p.202-206", actividad: "Trabajo autónomo. Gráficas montaña rusa y flotación.", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Reforzar lectura gráficas Energía vs Tiempo/Posición.",
          "Diferenciar presión hidrostática de empuje."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Consolidar conceptos de energía y fluidos.",
        activities: [
          "Socialización: Pingüino en hielo (Arquímedes).",
          "Conclusión: La energía se transforma."
        ],
        strategy: "Consolidación."
      }
    },
    evidencias: [
      "Resolución problemas conservación energía",
      "Predicción de flotabilidad",
      "Análisis situaciones fluidos"
    ],
    observaciones: {
      obs: "Dificultad en relacionar altura con energía potencial en gráficas.",
      acciones: [
        "Ejercicios extra de lectura de gráficas energéticas."
      ]
    },
    reflexion: "La conexión entre energía y movimiento es clave para entender la mecánica."
  },
  {
    id: 3,
    title: "Momento 3 – Termodinámica",
    general: {
      momento: "3 – Termodinámica",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Termodinámica, págs. 218–223"
    },
    proposito: {
      description: "Diferenciar calor y temperatura, y aplicar las leyes de la termodinámica para explicar procesos de transferencia de calor y cambios de estado.",
      alineacion: "Uso comprensivo del conocimiento científico. Componente Termodinámico."
    },
    saberes: {
      esenciales: [
        "Escalas temperatura, Dilatación, Calor específico",
        "Cambios de fase, Leyes termodinámica",
        "Procesos termodinámicos (isobárico, isocórico, etc.)"
      ],
      competencia: "Explicar cambios de estado y transferencias de energía térmica.",
      desempeno: "El estudiante identifica mecanismos de transferencia de calor e interpreta diagramas de fase."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Calor y Sensación",
        duration: "20 minutos",
        purpose: "Diferenciar sensación térmica de temperatura.",
        activities: [
          "Sensación térmica vs Temperatura real.",
          "Píldora 7: Dilatación. ¿Por qué el metal se siente más frío?",
        ],
        strategy: "Activación de saberes."
      },
      central: {
        title: "Desarrollo – Leyes y Procesos",
        duration: "75 minutos",
        purpose: "Analizar procesos térmicos y diagramas de fase.",
        stages: [
          { etapa: "1. Calor y Temperatura", paginas: "p.208-213", actividad: "Escalas. Gráfica Calor Latente. Transferencia calor.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Leyes y Procesos", paginas: "p.214-216", actividad: "Procesos iso/adiabáticos. Gráficas Presión vs Volumen.", pensamiento: "Explicación" },
          { etapa: "3. Resolución Problemas", paginas: "p.217-223", actividad: "Calentamiento agua. Gráficas temperatura vs tiempo.", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Gráfica Calor Latente es clave para el ICFES.",
          "Relación Energía interna, Calor y Trabajo."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Evaluación",
        duration: "25 minutos",
        purpose: "Verificar interpretación de gráficas.",
        activities: [
          "Quiz rápido: Identificar proceso termodinámico en gráfica P-V.",
          "Conclusión leyes termodinámica."
        ],
        strategy: "Evaluación formativa."
      }
    },
    evidencias: [
      "Interpretación gráfica cambios de fase",
      "Identificación procesos termodinámicos",
      "Diferenciación calor/temperatura"
    ],
    observaciones: {
      obs: "Confusión entre calor y temperatura persiste.",
      acciones: [
        "Reforzar definiciones y unidades de medida."
      ]
    },
    reflexion: "El uso de gráficas de cambio de fase aclaró los conceptos de calor latente."
  },
  {
    id: 4,
    title: "Momento 4 – Electromagnetismo",
    general: {
      momento: "4 – Electromagnetismo",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Electromagnetismo, págs. 234–238"
    },
    proposito: {
      description: "Analizar circuitos eléctricos básicos y fenómenos electromagnéticos, aplicando la Ley de Ohm y conceptos de carga y campo magnético.",
      alineacion: "Indagación y Uso comprensivo. Componente Electromagnetismo."
    },
    saberes: {
      esenciales: [
        "Carga, Coulomb, Campo eléctrico",
        "Circuitos (Serie/Paralelo), Ley de Ohm",
        "Magnetismo"
      ],
      competencia: "Relacionar voltaje, corriente y resistencia en circuitos.",
      desempeno: "El estudiante predice comportamiento de corriente/voltaje al modificar circuitos."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Electricidad en acción",
        duration: "20 minutos",
        purpose: "Contextualizar fenómenos eléctricos.",
        activities: [
          "Contexto: Pantallas táctiles (Capacitancia).",
          "Píldora 10: Electricidad y velocidad de la luz."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Circuitos y Campos",
        duration: "75 minutos",
        purpose: "Analizar circuitos y leyes eléctricas.",
        stages: [
          { etapa: "1. Electrostática", paginas: "p.225-229", actividad: "Fuerzas cargas. Campo eléctrico.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Electrodinámica", paginas: "p.230-232", actividad: "Ley de Ohm. Circuitos serie vs paralelo (bombillos).", pensamiento: "Explicación" },
          { etapa: "3. Taller y Aplicación", paginas: "p.234-238", actividad: "Ejemplo circuito interruptor. Taller circuitos mixtos/imanes.", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Análisis cualitativo de circuitos (qué pasa si se funde un bombillo).",
          "Relación electricidad y magnetismo."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Metacognición",
        duration: "25 minutos",
        purpose: "Consolidar análisis de circuitos.",
        activities: [
          "Revisión pregunta bombillo que ilumina más.",
          "Cierre Inducción básica."
        ],
        strategy: "Metacognición."
      }
    },
    evidencias: [
      "Predicción comportamiento circuitos",
      "Aplicación Ley de Ohm",
      "Conceptos campo eléctrico/magnético"
    ],
    observaciones: {
      obs: "Dificultad en circuitos mixtos.",
      acciones: [
        "Simplificar análisis paso a paso."
      ]
    },
    reflexion: "El análisis de bombillos en serie/paralelo fue muy efectivo para entender corriente y voltaje."
  },
  {
    id: 5,
    title: "Momento 5 – Ondas (Ondulatoria y Óptica)",
    general: {
      momento: "5 – Ondas",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Ondas, págs. 248–253"
    },
    proposito: {
      description: "Identificar características fundamentales de las ondas y explicar fenómenos ondulatorios (luz y sonido) como reflexión, refracción y Doppler.",
      alineacion: "Explicación de fenómenos. Componente Eventos Ondulatorios."
    },
    saberes: {
      esenciales: [
        "Elementos de onda, Sonido (Tono, Intensidad)",
        "Efecto Doppler, Óptica (Espejos/Lentes)",
        "Fenómenos ondulatorios (Reflexión, Refracción, etc.)"
      ],
      competencia: "Diferenciar fenómenos de reflexión, refracción, difracción e interferencia.",
      desempeno: "El estudiante reconoce cambios en frecuencia/velocidad de onda al cambiar medio o fuente."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Sonido y Movimiento",
        duration: "20 minutos",
        purpose: "Introducir Efecto Doppler y partes de la onda.",
        activities: [
          "Actividad: Ambulancia (Doppler).",
          "Repaso gráfica partes de una onda."
        ],
        strategy: "Activación de saberes."
      },
      central: {
        title: "Desarrollo – Ondas y Luz",
        duration: "75 minutos",
        purpose: "Explicar fenómenos ondulatorios y óptica.",
        stages: [
          { etapa: "1. Propiedades Ondas/Sonido", paginas: "p.241-245", actividad: "Frecuencia/Periodo. Sonido bajo agua. Tubos sonoros.", pensamiento: "Uso comprensivo" },
          { etapa: "2. Óptica y Luz", paginas: "p.246-247", actividad: "Ley de Snell (Refracción). Lentes convergentes/divergentes.", pensamiento: "Explicación" },
          { etapa: "3. Taller Práctico", paginas: "p.248-253", actividad: "Espejos, rayos de luz, cuerdas vibrantes.", pensamiento: "Indagación" }
        ],
        orientaciones: [
          "Uso constante de diagramas.",
          "Operaciones simplificadas (sin calculadora)."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Síntesis",
        duration: "25 minutos",
        purpose: "Comparar ondas y socializar taller.",
        activities: [
          "Cuadro comparativo Ondas Mecánicas vs Electromagnéticas.",
          "Socialización Taller Final."
        ],
        strategy: "Síntesis."
      }
    },
    evidencias: [
      "Identificación fenómenos ondulatorios",
      "Aplicación conceptos óptica geométrica",
      "Comprensión Efecto Doppler"
    ],
    observaciones: {
      obs: "El tema es extenso, priorizar conceptos clave.",
      acciones: [
        "Foco en gráficas y diagramas."
      ]
    },
    reflexion: "La óptica geométrica requiere mucha visualización."
  }
];

const socialesPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Competencias Ciudadanas",
    general: {
      momento: "1 – Competencias Ciudadanas",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Competencias Ciudadanas, págs. 344–348"
    },
    proposito: {
      description: "Comprender la estructura del Estado colombiano a partir de la Constitución de 1991, reconociendo derechos fundamentales, mecanismos de participación y analizando situaciones desde múltiples perspectivas.",
      alineacion: "Pensamiento Social e Interpretación. Comprende Estado Social de Derecho y evalúa argumentos."
    },
    saberes: {
      esenciales: [
        "Constitución de 1991, Ramas del poder, Organismos de control",
        "Mecanismos de participación (Tutela, Voto, Plebiscito)",
        "Multiperspectivismo"
      ],
      competencia: "Analizar conflictos reconociendo intereses y aplicar conceptos constitucionales.",
      desempeno: "El estudiante identifica mecanismos de protección y diferencia funciones de las ramas del poder."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Activación de saberes",
        duration: "20 minutos",
        purpose: "Introducir Estado Social de Derecho mediante casos cotidianos.",
        activities: [
          "Dilema del colegio: Expulsión por apariencia (Libre desarrollo personalidad).",
          "Pregunta: ¿Qué derecho se vulnera y cómo defenderse?"
        ],
        strategy: "Análisis de caso."
      },
      central: {
        title: "Desarrollo – Estructura y Derechos",
        duration: "75 minutos",
        purpose: "Analizar estructura del Estado y mecanismos de protección.",
        stages: [
          { etapa: "1. Estructura del Estado", paginas: "p.328-335", actividad: "Ramas vs Organismos control. Entrenamiento conceptual.", pensamiento: "Pensamiento Social" },
          { etapa: "2. Derechos y Protección", paginas: "p.336-337", actividad: "Tutela vs Acción Popular. Píldora 4 (Fuentes).", pensamiento: "Pensamiento Sistémico" },
          { etapa: "3. Análisis Perspectivas", paginas: "p.338-343", actividad: "Caso Aborto: Argumentos Iglesia vs Salud Pública.", pensamiento: "Interpretación" }
        ],
        orientaciones: [
          "Tutela protege derechos fundamentales, no colectivos.",
          "Diferenciar opiniones de argumentos constitucionales."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Resolver taller práctico y reflexionar sobre empatía.",
        activities: [
          "Taller Mídete (p.346-348): Conflictos escolares/ciudadanos.",
          "Reflexión: Dificultad de ponerse en los zapatos del otro."
        ],
        strategy: "Consolidación."
      }
    },
    evidencias: [
      "Identificación mecanismo de tutela",
      "Diferenciación ramas del poder",
      "Análisis multiperspectivista de conflicto"
    ],
    observaciones: {
      obs: "Confusión común entre derechos fundamentales y colectivos.",
      acciones: [
        "Repasar listado básico de derechos fundamentales."
      ]
    },
    reflexion: "El análisis de casos reales facilitó la comprensión de mecanismos abstractos como la tutela."
  },
  {
    id: 2,
    title: "Momento 2 – Historia y Cultura",
    general: {
      momento: "2 – Historia y Cultura",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Historia y Cultura, págs. 362–364"
    },
    proposito: {
      description: "Establecer relaciones cronológicas y causales entre eventos de historia universal y de Colombia, analizando impacto de ideologías y conflictos.",
      alineacion: "Pensamiento Social y Reflexivo. Dimensiones espaciales y temporales."
    },
    saberes: {
      esenciales: [
        "Guerras Mundiales, Guerra Fría, Dictaduras",
        "La Violencia, Frente Nacional, Constitución 91",
        "Ideologías (Capitalismo, Socialismo)"
      ],
      competencia: "Identificar causas y consecuencias de procesos históricos y relación con el presente.",
      desempeno: "El estudiante ubica temporalmente eventos y los relaciona con el contexto global."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Contextualización Temporal",
        duration: "20 minutos",
        purpose: "Ubicar eventos en línea de tiempo comparada.",
        activities: [
          "Línea de Tiempo Comparada (p.353): Mundo vs Colombia.",
          "Relacionar 2da Guerra Mundial con gobierno Eduardo Santos."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Historia Comparada",
        duration: "75 minutos",
        purpose: "Analizar procesos históricos globales y locales.",
        stages: [
          { etapa: "1. Historia Universal", paginas: "p.349-355", actividad: "Mapas Europa. Antisemitismo/Totalitarismo.", pensamiento: "Pensamiento Social" },
          { etapa: "2. Historia Colombia", paginas: "p.356-357", actividad: "La Violencia, Gaitán. Impacto Crisis del 29.", pensamiento: "Pensamiento Reflexivo" },
          { etapa: "3. Cultura e Ideologías", paginas: "p.358-359", actividad: "Izquierda vs Derecha. Multiculturalismo.", pensamiento: "Pensamiento Sistémico" }
        ],
        orientaciones: [
          "No memorizar fechas, entender periodos y causas.",
          "Relación antecedente -> hecho -> consecuencia."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Evaluación",
        duration: "25 minutos",
        purpose: "Evaluar comprensión histórica.",
        activities: [
          "Taller (p.362-364).",
          "Discusión Frente Nacional y exclusión política."
        ],
        strategy: "Evaluación formativa."
      }
    },
    evidencias: [
      "Ubicación temporal de eventos",
      "Relación contexto global-local",
      "Identificación causas Frente Nacional"
    ],
    observaciones: {
      obs: "Dificultad para relacionar eventos simultáneos en diferentes lugares.",
      acciones: [
        "Uso intensivo de líneas de tiempo paralelas."
      ]
    },
    reflexion: "La comparación constante entre historia mundial y colombiana enriqueció la perspectiva."
  },
  {
    id: 3,
    title: "Momento 3 – Espacio, Territorio y Ambiente",
    general: {
      momento: "3 – Relaciones con el Espacio",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Espacio y Ambiente, págs. 379–381"
    },
    proposito: {
      description: "Analizar interacciones humano-entorno, fenómenos demográficos y problemáticas ambientales en el territorio colombiano y global.",
      alineacion: "Pensamiento Reflexivo y Sistémico. Desarrollo Sostenible y relaciones económicas/ambientales."
    },
    saberes: {
      esenciales: [
        "Geografía física/política, Demografía",
        "Sectores económicos vs Ambiente",
        "Desarrollo Sostenible, Calentamiento Global"
      ],
      competencia: "Evaluar impacto de políticas económicas en ambiente y comunidades.",
      desempeno: "El estudiante interpreta mapas y propone soluciones a conflictos socio-ambientales."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Ubicación Espacial",
        duration: "20 minutos",
        purpose: "Reconocer territorio y patrones poblacionales.",
        activities: [
          "Ejercicio Ubicación Espacial (p.368).",
          "Pregunta: ¿Por qué la población se concentra en región Andina?"
        ],
        strategy: "Activación de saberes."
      },
      central: {
        title: "Desarrollo – Territorio y Conflictos",
        duration: "75 minutos",
        purpose: "Analizar problemáticas espaciales y ambientales.",
        stages: [
          { etapa: "1. Conceptos Básicos", paginas: "p.365-369", actividad: "Demografía, Desarrollo Sostenible. Píldora 10.", pensamiento: "Pensamiento Social" },
          { etapa: "2. Problemáticas Colombia", paginas: "p.370-373", actividad: "Mapa desplazamiento. Minería vs Ambiente. Cosmovisión indígena.", pensamiento: "Pensamiento Sistémico" },
          { etapa: "3. Análisis Conflictos", paginas: "p.374-376", actividad: "Caso práctico conflicto ambiental.", pensamiento: "Pensamiento Reflexivo" }
        ],
        orientaciones: [
          "Reforzar lectura de mapas y gráficas estadísticas.",
          "Analizar dimensiones: económica, ambiental, social."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Aplicación",
        duration: "25 minutos",
        purpose: "Aplicar análisis sistémico.",
        activities: [
          "Taller Mídete (p.379-381).",
          "Reflexión Objetivos Desarrollo Sostenible (ODS)."
        ],
        strategy: "Aplicación."
      }
    },
    evidencias: [
      "Interpretación mapa desplazamiento",
      "Análisis conflicto socio-ambiental",
      "Comprensión desarrollo sostenible"
    ],
    observaciones: {
      obs: "Falta de familiaridad con geografía política básica.",
      acciones: [
        "Ejercicios rápidos de ubicación en mapa mudo."
      ]
    },
    reflexion: "El enfoque en conflictos reales (minería) generó debate y pensamiento crítico."
  },
  {
    id: 4,
    title: "Momento 4 – Ética, Política y Economía",
    general: {
      momento: "4 – Ético-Políticas y Económicas",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Economía y Política, págs. 392–394"
    },
    proposito: {
      description: "Comprender principios básicos de economía y modelos de desarrollo, analizando efectos en desigualdad y relaciones internacionales.",
      alineacion: "Pensamiento Social y Sistémico. Conceptos económicos y tensiones políticas."
    },
    saberes: {
      esenciales: [
        "Sectores económicos, Oferta y Demanda",
        "Inflación, Globalización, TLC",
        "Neoliberalismo vs Estado de Bienestar"
      ],
      competencia: "Entender cómo factores económicos afectan vida cotidiana y política.",
      desempeno: "El estudiante predice efectos en precios y entiende consecuencias de TLC."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Economía Cotidiana",
        duration: "20 minutos",
        purpose: "Introducir Ley de Oferta y Demanda.",
        activities: [
          "¿Por qué subió la papa? Oferta y Demanda.",
          "Lectura Píldoras 12 y 13 (Precios/Mercado)."
        ],
        strategy: "Contextualización."
      },
      central: {
        title: "Desarrollo – Modelos y Globalización",
        duration: "75 minutos",
        purpose: "Analizar conceptos económicos y políticos.",
        stages: [
          { etapa: "1. Conceptos Económicos", paginas: "p.383-385", actividad: "Sectores económicos. Aranceles, Inflación.", pensamiento: "Pensamiento Sistémico" },
          { etapa: "2. Modelos Políticos", paginas: "p.388-389", actividad: "Espectro político. Polarización (Píldora 14).", pensamiento: "Pensamiento Social" },
          { etapa: "3. Globalización", paginas: "p.390-391", actividad: "Desafíos contemporáneos: Desigualdad.", pensamiento: "Pensamiento Reflexivo" }
        ],
        orientaciones: [
          "Economía = administración de recursos escasos.",
          "Clarificar sectores económicos (geo-economía)."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Consolidar conceptos económicos.",
        activities: [
          "Taller Final (p.392-394).",
          "Reflexión: Voto informado."
        ],
        strategy: "Consolidación."
      }
    },
    evidencias: [
      "Predicción cambios precios",
      "Clasificación sectores económicos",
      "Análisis impacto globalización"
    ],
    observaciones: {
      obs: "Confusión con términos como inflación y aranceles.",
      acciones: [
        "Usar ejemplos de la canasta familiar."
      ]
    },
    reflexion: "Conectar economía con el bolsillo de los estudiantes aumentó el interés significativamente."
  }
];

const inglesPlans: LessonPlan[] = [
  {
    id: 1,
    title: "Momento 1 – Words, Meanings, Contexts",
    general: {
      momento: "1 – Words, Meanings, Contexts",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Parte 1, 2 y 3 (Págs. 414–416)"
    },
    proposito: {
      description: "Desarrollar la competencia léxica y pragmática para relacionar definiciones con palabras, identificar propósitos comunicativos en avisos y completar conversaciones cotidianas.",
      alineacion: "Conocimiento léxico, pragmático y comunicativo. Comprende palabras, lugares y respuestas."
    },
    saberes: {
      esenciales: [
        "Vocabulario por categorías (cuerpo, lugares, descripciones)",
        "Interpretación de señalética",
        "Saludos y respuestas funcionales"
      ],
      competencia: "Comprende palabras en categorías, reconoce lugares basados en avisos y elige respuesta adecuada.",
      desempeno: "El estudiante asocia palabras clave y contexto situacional para resolver preguntas."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Warm-up & Vocabulary",
        duration: "20 minutos",
        purpose: "Activar vocabulario mediante asociación rápida.",
        activities: [
          "Word Association: Categorías rápidas (Places, Body).",
          "Revisión glosario p.398."
        ],
        strategy: "Asociación léxica."
      },
      central: {
        title: "Desarrollo – Lexical & Pragmatic",
        duration: "75 minutos",
        purpose: "Aplicar estrategias de palabras clave y contexto.",
        stages: [
          { etapa: "1. Parte 1 (Lexical)", paginas: "p.399-400", actividad: "Body Parts. Buscar keywords en definición.", pensamiento: "Conocimiento Léxico" },
          { etapa: "2. Parte 2 (Pragmatic)", paginas: "p.401-403", actividad: "Avisos. ¿Dónde lo vería? ¿A quién va dirigido?", pensamiento: "Pragmática" },
          { etapa: "3. Parte 3 (Communicative)", paginas: "p.404-406", actividad: "Conversaciones. Coherencia pregunta-respuesta.", pensamiento: "Comunicativa" }
        ],
        orientaciones: [
          "Buscar palabra clave en definición.",
          "Evitar traducciones literales en conversaciones."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Consolidación",
        duration: "25 minutos",
        purpose: "Resolver taller práctico integrando partes 1, 2 y 3.",
        activities: [
          "Taller Mídete (p.414-416).",
          "Socialización errores comunes."
        ],
        strategy: "Consolidación."
      }
    },
    evidencias: [
      "Asociación correcta definición-palabra",
      "Identificación lugar de aviso",
      "Selección respuesta coherente"
    ],
    observaciones: {
      obs: "Tendencia a traducir literalmente frases idiomáticas.",
      acciones: [
        "Enfatizar uso de expresiones fijas (chunks)."
      ]
    },
    reflexion: "La estrategia de keywords fue efectiva para la Parte 1. La Parte 3 requiere más exposición a diálogos reales."
  },
  {
    id: 2,
    title: "Momento 2 – Cohesion and Coherence",
    general: {
      momento: "2 – Cohesion and Coherence",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Gramática y Textos Incompletos (Págs. 427-432)"
    },
    proposito: {
      description: "Fortalecer el conocimiento gramatical para completar textos, identificando estructuras verbales, preposiciones y conectores que den sentido y coherencia.",
      alineacion: "Conocimiento gramatical y léxico. Elige categoría gramatical correcta."
    },
    saberes: {
      esenciales: [
        "Tiempos verbales (Present, Past, Perfect, Future)",
        "Preposiciones (IN, ON, AT)",
        "Sustantivos contables/incontables (Much/Many)"
      ],
      competencia: "Elige la palabra correcta para completar un texto según gramática y contexto.",
      desempeno: "El estudiante identifica tiempos verbales y preposiciones adecuadas."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Grammar Challenge",
        duration: "20 minutos",
        purpose: "Agilizar cambio de tiempos verbales.",
        activities: [
          "Time Travel: Cambiar frases de presente a pasado/futuro.",
          "Repaso contracciones y terminaciones -ing."
        ],
        strategy: "Activación gramatical."
      },
      central: {
        title: "Desarrollo – Grammar in Context",
        duration: "75 minutos",
        purpose: "Aplicar reglas gramaticales en textos.",
        stages: [
          { etapa: "1. Tiempos Verbales", paginas: "p.407-413", actividad: "Simple Past vs Present Perfect. Tabla gramatical.", pensamiento: "Gramatical" },
          { etapa: "2. Preposiciones", paginas: "p.420, 440", actividad: "Triángulo IN-ON-AT. Much vs Many.", pensamiento: "Gramatical" },
          { etapa: "3. Parte 4 vs Parte 7", paginas: "p.417-418", actividad: "Diferencia complejidad. Ejercicio Battle of Britain.", pensamiento: "Gramatical-Léxico" }
        ],
        orientaciones: [
          "Leer oración completa antes de elegir.",
          "Descartar opciones gramaticalmente incorrectas."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Taller Mídete",
        duration: "25 minutos",
        purpose: "Evaluar precisión gramatical en textos.",
        activities: [
          "Textos: Helen Young y Aaron's Choice (p.430-431).",
          "Feedback reglas preposiciones."
        ],
        strategy: "Evaluación formativa."
      }
    },
    evidencias: [
      "Uso correcto tiempos verbales",
      "Selección adecuada preposiciones",
      "Completación coherente de textos"
    ],
    observaciones: {
      obs: "Confusión recurrente entre IN, ON, AT.",
      acciones: [
        "Usar recurso visual del triángulo de preposiciones."
      ]
    },
    reflexion: "La distinción entre Parte 4 (básica) y Parte 7 (compleja) ayudó a enfocar el nivel de exigencia."
  },
  {
    id: 3,
    title: "Momento 3 – Reading Comprehension",
    general: {
      momento: "3 – Reading Comprehension",
      duracion: "120 minutos",
      tipo: "ADN Tipo 2 – Profundización",
      evidencia: "Taller Saber Lab – Lectura Literal e Inferencial (Págs. 444-448)"
    },
    proposito: {
      description: "Mejorar la capacidad de comprensión lectora diferenciando entre información explícita e implícita, identificando la intención del autor y el tono del texto.",
      alineacion: "Comprensión literal e inferencial. Parafraseo y deducción."
    },
    saberes: {
      esenciales: [
        "Sinónimos y antónimos",
        "Skimming y Scanning",
        "Identificación de idea principal e intención"
      ],
      competencia: "Parafrasea información y deduce actitudes u opiniones del autor.",
      desempeno: "El estudiante localiza datos específicos e infiere información no explícita."
    },
    desarrollo: {
      apertura: {
        title: "Apertura – Reading Strategy",
        duration: "20 minutos",
        purpose: "Diferenciar lectura literal de inferencial.",
        activities: [
          "Concepto: Literal vs Inferencial (Ejemplo cotidiano).",
          "Vocabulario Verbs y Adjectives (p.433)."
        ],
        strategy: "Estrategia de lectura."
      },
      central: {
        title: "Desarrollo – Literal & Inferencial",
        duration: "75 minutos",
        purpose: "Practicar técnicas de lectura y resolución de preguntas.",
        stages: [
          { etapa: "1. Lectura Literal (Parte 5)", paginas: "p.434-438", actividad: "Joel and Ethan. Técnica de Paráfrasis.", pensamiento: "Literal" },
          { etapa: "2. Lectura Inferencial (Parte 6)", paginas: "p.439-440", actividad: "Intención del autor. Influencers/Video games.", pensamiento: "Inferencial" },
          { etapa: "3. Análisis Actitud", paginas: "p.445", actividad: "Social Media. ¿A favor o en contra? Adjetivos.", pensamiento: "Crítico" }
        ],
        orientaciones: [
          "Evidence Hunting: Buscar línea que justifica.",
          "Si no hay pistas en el texto, no es la respuesta."
        ],
        strategy: "Profundización con material guiado."
      },
      cierre: {
        title: "Cierre – Evaluación y Tips",
        duration: "25 minutos",
        purpose: "Aplicar estrategias en textos tipo examen.",
        activities: [
          "Taller Mídete (p.444, 448).",
          "Reflexión: Gestión del tiempo (Scanning)."
        ],
        strategy: "Evaluación sumativa."
      }
    },
    evidencias: [
      "Ubicación de información específica",
      "Deducción correcta de intención",
      "Identificación de tono del texto"
    ],
    observaciones: {
      obs: "Estudiantes intentan adivinar sin leer el texto completo.",
      acciones: [
        "Practicar lectura rápida (skimming) antes de responder."
      ]
    },
    reflexion: "La búsqueda de evidencia ('Evidence Hunting') redujo las respuestas basadas en suposiciones personales."
  }
];

export const areas: SubjectArea[] = [
  {
    id: 'lectura-critica',
    name: 'Lectura Crítica',
    iconName: 'book',
    description: 'Análisis textual, argumentación y pensamiento crítico.',
    color: 'indigo',
    plans: lecturaCriticaPlans
  },
  {
    id: 'matematicas',
    name: 'Matemáticas',
    iconName: 'calculator',
    description: 'Razonamiento cuantitativo, geometría y estadística.',
    color: 'emerald',
    plans: matematicasPlans
  },
  {
    id: 'biologia',
    name: 'Biología',
    iconName: 'dna',
    description: 'Célula, organismos, ecosistemas y CTS.',
    color: 'cyan',
    plans: biologiaPlans
  },
  {
    id: 'quimica',
    name: 'Química',
    iconName: 'flask',
    description: 'Materia, energía, reacciones y química orgánica.',
    color: 'rose',
    plans: quimicaPlans
  },
  {
    id: 'fisica',
    name: 'Física',
    iconName: 'atom',
    description: 'Mecánica, energía, termodinámica, electromagnetismo y ondas.',
    color: 'violet',
    plans: fisicaPlans
  },
  {
    id: 'sociales',
    name: 'Ciencias Sociales',
    iconName: 'globe',
    description: 'Historia, geografía, economía y competencias ciudadanas.',
    color: 'amber',
    plans: socialesPlans
  },
  {
    id: 'ingles',
    name: 'Inglés',
    iconName: 'languages',
    description: 'Vocabulario, gramática y comprensión lectora.',
    color: 'orange',
    plans: inglesPlans
  }
];

// Default export for backward compatibility if needed, though we should use areas now
export const lessonPlans = lecturaCriticaPlans;