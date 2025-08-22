import type { Script } from '../../types/dialogue';

export const minireto6: Script = [
  { text: 'Reto 6 — el último antes de la puerta final.', choices: [{ text: 'Continuar' }] },

  {
    text: 'Necesitas información para estudiar. ¿Cuál de estos lugares es el mejor?',
    choices: [
      { text: 'Biblioteca', correct: true },
      { text: 'Cafetería', next: 3 },
      { text: 'Tienda de ropa', next: 3 },
    ],
  },

  { text: '¡Bien! Marcando progreso del reto 6.', choices: [{ text: 'Terminar', next: 9999 }] },

  { text: 'Piensa dónde hay libros y silencio…', choices: [{ text: 'Reintentar', next: 1 }] },
];
