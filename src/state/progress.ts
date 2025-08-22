export type RetoId = 1 | 2 | 3 | 4 | 5 | 6;

type RetosState = Record<RetoId, boolean>;

const defaultState: RetosState = { 1:false, 2:false, 3:false, 4:false, 5:false, 6:false };

const progress = {
  retos: { ...defaultState } as RetosState,

  markDone(id: RetoId) {
    this.retos[id] = true;
  },

  reset() {
    (Object.keys(this.retos) as unknown as RetoId[]).forEach(k => (this.retos[k] = false));
  },

  // Para la puerta de Scene1 -> Scene2
  allDone(): boolean {
    return this.retos[1] && this.retos[2] && this.retos[3];
  },

  // Para la puerta de Scene2 -> FinalScene
  allDoneFinal(): boolean {
    return this.retos[4] && this.retos[5] && this.retos[6];
  },
};

export default progress;

