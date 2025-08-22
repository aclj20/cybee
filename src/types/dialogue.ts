export type Choice = {
  text: string;
  /** Índice del siguiente paso en el script. Si no se indica, pasa al siguiente (idx+1). */
  next?: number;
  /** Marca de correcto si quieres resaltar o contabilizar (opcional). */
  correct?: boolean;
  /** Efecto lateral opcional (sonido, sumar puntos, etc.). */
  onPick?: () => void;
};

export type Step = {
  text: string;
  choices: Choice[];     // ← ahora cada paso ofrece opciones
};

export type Script = Step[];
