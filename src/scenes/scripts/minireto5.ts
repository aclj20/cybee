import type { Script } from '../../types/dialogue';

export const minireto5: Script = [
  { text: 'Reto 5 — vas muy bien.', choices: [{ text: 'Continuar' }] },

  {
    text: 'Buscas un lugar para comprar medicamentos. ¿A dónde irías?',
    choices: [
      { text: 'Farmacia', correct: true },
      { text: 'Panadería', next: 3 },
      { text: 'Parque', next: 3 },
    ],
  },

  { text: '¡Exacto! Marcando progreso del reto 5.', choices: [{ text: 'Terminar', next: 9999 }] },

  { text: 'No, no venden medicinas ahí. Intenta de nuevo.', choices: [{ text: 'Reintentar', next: 1 }] },
];
