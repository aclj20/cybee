import type { Script } from '../../types/dialogue';

export const minireto2: Script = [
  { text: '¡Buen trabajo con el primer reto! Vamos al segundo.', choices: [{ text: 'Continuar' }] },
  { text: '¿En qué tienda podrías comprar ropa?', choices: [
      { text: 'Centro Comercial', correct: true },
      { text: 'Brownies', next: 3 },
      { text: 'Café', next: 3 },
  ]},
  { text: '¡Exacto! El centro comercial tiene de todo.', choices: [{ text: 'Terminar', next: 9999 }] },
  { text: 'No, esa no. Mira bien los letreros del mapa.', choices: [{ text: 'Reintentar', next: 1 }] },
];
