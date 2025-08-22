import Phaser from 'phaser';
import DialogueBox from '../objects/DialogueBox';
import ScriptRunner from '../objects/ScriptRunner';

import { minireto1 } from './scripts/minireto1';
import { minireto2 } from './scripts/minireto2';
import { minireto3 } from './scripts/minireto3';
import { minireto4 } from './scripts/minireto4';
import { minireto5 } from './scripts/minireto5';
import { minireto6 } from './scripts/minireto6';

import progress from '../state/progress';

const SCRIPTS: Record<number, any> = {
  1: minireto1, 2: minireto2, 3: minireto3,
  4: minireto4, 5: minireto5, 6: minireto6,
};

export default class MiniRetoScene extends Phaser.Scene {
  constructor(){ super('MiniRetoScene'); }

  preload(){
    // placeholder character (usa tu arte real cuando lo tengas)
    const p = new URL('../player/assets/01.png', import.meta.url).toString();
    this.load.image('char', p);
  }

  // ⬅️ añade "from" para saber a qué escena volver (Scene1 o Scene2)
  create(data: { reto: number; from?: string }){
    const cam = this.cameras.main;
    const cx = cam.centerX, cy = cam.centerY;
    const panelW = cam.width * 0.75;
    const panelH = cam.height * 0.8;

    // solo el top recibe clicks (evita que algo debajo “se coma” el click)
    this.input.setTopOnly(true);

    const bg = this.add.rectangle(cx, cy, panelW, panelH, 0xf3f4f6)
      .setOrigin(0.5)
      .setStrokeStyle(2,0x111111,0.3)
      .setScrollFactor(0);

    const title = this.add.text(
      cx, cy - panelH*0.45, `¡Minireto ${data.reto}!`,
      { fontFamily:'sans-serif', fontSize:'26px', color:'#111', fontStyle:'bold' }
    ).setOrigin(0.5).setScrollFactor(0);

    const close = this.add.text(
      cx + panelW*0.48, cy - panelH*0.46, 'X',
      { fontSize:'20px', color:'#f00', backgroundColor:'#fff', padding:{left:6,right:6,top:2,bottom:2} }
    ).setOrigin(0.5).setInteractive({useHandCursor:true}).setScrollFactor(0);

    close.on('pointerdown', ()=>{
      this.scene.stop(); 
      // ⬇️ vuelve a la escena que abrió el overlay
      this.scene.resume(data.from ?? 'Scene1');
    });

    // personaje a la izquierda (opcional)
    this.add.image(cx - panelW*0.3, cy + panelH*0.35, 'char')
      .setOrigin(0.5,1)
      .setScale(0.35)
      .setScrollFactor(0);

    const dlg = new DialogueBox(this, cx + panelW*0.15, cy, panelW*0.52, panelH*0.6);
    dlg.setScrollFactor(0).setDepth(1000);
    this.children.bringToTop(dlg);

    // fallback seguro por si falta un script
    const script = SCRIPTS[data.reto] ?? minireto1;

    const runner = new ScriptRunner(script);
    const render = () => dlg.render(runner.current(), c => runner.pick(c));
    render();
    runner.on('step', render);

    runner.on('complete', ()=>{
      // ⬇️ marcar cualquier reto 1..6 (no solo 1..3)
      if (data.reto >= 1 && data.reto <= 6) {
        // @ts-ignore garantizado por el rango
        progress.markDone(data.reto);
      }
      this.game.events.emit('reto-completado', data.reto);

      this.scene.stop();
      // ⬇️ vuelve a quien lo llamó (Scene1 o Scene2)
      this.scene.resume(data.from ?? 'Scene1');
    });
  }
}
