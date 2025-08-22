import type { Script } from '../../types/dialogue';

export const minireto3: Script = [
  { text: 'Último reto. ¡Tú puedes!', choices: [{ text: 'Continuar' }] },
  { text: '¿Qué lugar parece vender postres?', choices: [
      { text: 'Brownies', correct: true },
      { text: 'Café', next: 3 },
      { text: 'Centro Comercial', next: 3 },
  ]},
  { text: '¡Siii! Brownies suena delicioso.', choices: [{ text: 'Terminar', next: 9999 }] },
  { text: 'Uy, no. Revisa de nuevo el mapa.', choices: [{ text: 'Reintentar', next: 1 }] },
];
