import type { Script } from '../../types/dialogue';

export const minireto1: Script = [
  { text: '¡Vamos con el primer reto!', choices: [{ text: 'Continuar' }] },

  {
    text: '¿Cómo se llama la cafetería del centro?',
    choices: [
      { text: 'Café', correct: true },
      { text: 'Brownies', next: 3 },
      { text: 'Biblioteca', next: 3 },
    ],
  },

  { text: '¡Correcto! Con eso puedo recalibrar el cronómetro.', choices: [
    { text: 'Terminar', next: 9999 }  // 9999 => forzamos "complete" en ScriptRunner
  ]},

  { text: 'Mmm… no. Mira bien los letreros del mapa.', choices: [
    { text: 'Reintentar', next: 1 }
  ]},
];
