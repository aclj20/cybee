import Phaser from 'phaser';
import type { Step, Choice } from '../types/dialogue';

export default class DialogueBox extends Phaser.GameObjects.Container {
  private box: Phaser.GameObjects.Rectangle;
  private text: Phaser.GameObjects.Text;
  private optionButtons: Phaser.GameObjects.Container[] = [];

  constructor(scene: Phaser.Scene, x: number, y: number, width=360, height=220){
    super(scene, x, y);
    scene.add.existing(this);

    this.box = scene.add.rectangle(0, 0, width, height, 0xffffff)
      .setOrigin(0.5).setStrokeStyle(2, 0x333333, 0.65);
    this.add(this.box);

    this.text = scene.add.text(-width/2 + 18, -height/2 + 16, '', {
      fontFamily: 'sans-serif', fontSize: '18px', color: '#111', wordWrap: { width: width - 36 }
    }).setOrigin(0,0);
    this.add(this.text);
  }

  destroy(fromScene?: boolean): void {
    this.optionButtons.forEach(b => b.destroy());
    this.optionButtons = [];
    super.destroy(fromScene);
  }

  private makeButton(label: string, onClick: () => void): Phaser.GameObjects.Container {
    const w = this.box.width - 36;
    const h = 36;

    const container = this.scene.add.container(0, 0);

    // fondo del botón
    const bg = this.scene.add.rectangle(0, 0, w, h, 0x3077f0, 1)
      .setOrigin(0.5)
      .setStrokeStyle(1, 0x154c9e, 0.9);

    const txt = this.scene.add.text(0, 0, label, {
      fontFamily: 'sans-serif',
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5);

    // ⚠️ Zona de interacción independiente (más confiable que el container)
    const zone = this.scene.add.zone(0, 0, w, h)
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    container.add([bg, txt, zone]);
    container.setSize(w, h);

    // feedback visual + click seguro (down/up)
    let inside = false;
    zone.on('pointerover', () => { inside = true;  bg.setFillStyle(0x5793ff); });
    zone.on('pointerout',  () => { inside = false; bg.setFillStyle(0x3077f0); });
    zone.on('pointerdown', () => { bg.setFillStyle(0x225ed6); });
    zone.on('pointerup',   () => {
      bg.setFillStyle(inside ? 0x5793ff : 0x3077f0);
      if (inside) onClick();
    });

    return container;
  }


  render(step: Step, onPick: (c: Choice)=>void){
    this.text.setText(step.text);
    this.optionButtons.forEach(b => b.destroy());
    this.optionButtons = [];

    const startY = this.box.height/2 - 46;
    const gap = 44;

    step.choices.forEach((c, i)=>{
      const btn = this.makeButton(c.text, ()=> onPick(c));
      btn.setPosition(0, startY - i*gap);
      this.add(btn);
      this.optionButtons.push(btn);
    });
  }
}
