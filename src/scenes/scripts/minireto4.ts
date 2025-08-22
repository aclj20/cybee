import type { Script } from '../../types/dialogue';

export const minireto4: Script = [
  { text: 'Reto 4 — ¡segunda zona desbloqueada! Empecemos.', choices: [{ text: 'Continuar' }] },

  {
    text: 'Ves techos nevados y gente con abrigos. ¿En qué estación estamos?',
    choices: [
      { text: 'Invierno', correct: true },
      { text: 'Primavera', next: 3 },
      { text: 'Verano', next: 3 },
    ],
  },

  { text: '¡Correcto! Marcando progreso del reto 4.', choices: [{ text: 'Terminar', next: 9999 }] },

  { text: 'Mmm… mira bien el entorno frío.', choices: [{ text: 'Reintentar', next: 1 }] },
];
