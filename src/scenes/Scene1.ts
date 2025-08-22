// src/scenes/Scene1.ts
import Phaser from 'phaser';
import progress, { type RetoId } from '../state/progress';
import { ASSETS } from '../config/assets';

const PLAYER_RADIUS = 30;

export default class Scene1 extends Phaser.Scene {
  private player!: Phaser.GameObjects.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private enterKey!: Phaser.Input.Keyboard.Key;

  private objects: Array<Phaser.GameObjects.Image | Phaser.GameObjects.Rectangle> = [];
  private door!: Phaser.GameObjects.Image;
  private progressText!: Phaser.GameObjects.Text;
  private doorUnlocked = false;

  constructor(){ super('Scene1'); }

  preload(){ }

  create(){
    // background
    const cam = this.cameras.main;
    this.add.image(0,0,ASSETS.bg.scene1).setOrigin(0,0).setDepth(-1000).setDisplaySize(cam.width, cam.height);

    // player
    const GROUND_MARGIN = 0;
    const SCALE = 4; // ajusta a gusto
    this.player = this.add.sprite(cam.centerX, this.cameras.main.height - GROUND_MARGIN, ASSETS.player.leftUpDown, 0)
      .setOrigin(0.5,1)
      .setScale(SCALE);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.enterKey = this.input.keyboard.addKey('ENTER');
    this.input.setTopOnly(true);

    // animations (down/up from sheet01, side-right from sheet02, left from sheet01)
    const row = (r:number)=>({ start:r*4, end:r*4+3 });
    if (!this.anims.exists('walk-down')) {
      this.anims.create({ key:'walk-down', frames: this.anims.generateFrameNumbers(ASSETS.player.leftUpDown, row(0)), frameRate:8, repeat:-1 });
      this.anims.create({ key:'walk-up', frames: this.anims.generateFrameNumbers(ASSETS.player.leftUpDown, row(1)), frameRate:8, repeat:-1 });
      this.anims.create({ key:'walk-left', frames: this.anims.generateFrameNumbers(ASSETS.player.leftUpDown, row(3)), frameRate:8, repeat:-1 });
      this.anims.create({ key:'walk-right', frames: this.anims.generateFrameNumbers(ASSETS.player.right, row(2)), frameRate:8, repeat:-1 });
    }

    // interactables (3 images) + door image
    const makeImg = (x:number,y:number,key:string)=> this.add.image(x,y,key).setOrigin(0.5).setDisplaySize(60,60).setInteractive({useHandCursor:true});
    const MARGIN = 16;

    this.objects = [
      makeImg(700,650,ASSETS.interactables.obj1),
      makeImg(230,650,ASSETS.interactables.obj2),
      makeImg(1600,370,ASSETS.interactables.obj3),
    ];

    // Guardar escala base y tween slot
    this.objects.slice(0, 3).forEach(o => {
      if (o instanceof Phaser.GameObjects.Image) {
        o.setDataEnabled();
        o.setData('baseScale', o.scaleX);
        o.setData('pulseTween', null);
      }
    });

    // Door como imagen en esquina inferior derecha
    this.door = this.add.image(500, 400, ASSETS.interactables.door)
      .setOrigin(0.5)
      .setDisplaySize(60, 60)
      .setInteractive({ useHandCursor: true });

    this.door.setPosition(
      cam.width  - MARGIN - this.door.displayWidth  / 2,
      cam.height - MARGIN - this.door.displayHeight / 2
    );
    this.objects.push(this.door);

    // Helpers (hover) para minirretos
    const startPulse = (img: Phaser.GameObjects.Image) => {
      if (!img.getData('pulseTween')) {
        const tw = this.tweens.add({
          targets: img,
          alpha: { from: 1, to: 0.85 },
          yoyo: true,
          repeat: -1,
          duration: 220,
          ease: 'Sine.InOut'
        });
        img.setData('pulseTween', tw);
      }
      const base = img.getData('baseScale') ?? img.scaleX ?? 1;
      img.setScale(base * 1.18);
      img.setTint(0xffff66);
    };

    const stopPulse = (img: Phaser.GameObjects.Image) => {
      const tw = img.getData('pulseTween');
      if (tw) { tw.stop(); img.setData('pulseTween', null); }
      img.setAlpha(1);
      const base = img.getData('baseScale') ?? img.scaleX ?? 1;
      img.setScale(base);
    };

    // Hover para idx 0..2 (minirretos)
    this.objects.slice(0, 3).forEach((o, i) => {
      if (o instanceof Phaser.GameObjects.Image) {
        o.setDataEnabled();
        o.setData('baseScale', o.scaleX);
        o.setData('hover', false);
        o.setData('near', false);
        o.setData('pulseTween', null);

        o.on('pointerover', () => {
          o.setData('hover', true);
          startPulse(o);
        });

        o.on('pointerout', () => {
          o.setData('hover', false);
          if (!o.getData('near')) {
            stopPulse(o);
            const retoId = (i + 1) as import('../state/progress').RetoId;
            const done = (progress as any).retos[retoId];
            done ? o.setTint(0x95a5a6) : o.clearTint();
          }
        });
      }
    });

    // progress UI
    this.progressText = this.add.text(16,16,'',{ fontFamily:'sans-serif', fontSize:'16px', color:'#111' });
    this.refreshProgressUI();

    // events
    this.game.events.on('reto-completado', this.onRetoCompletado, this);
    this.events.on(Phaser.Scenes.Events.WAKE, this.refreshProgressUI, this);

    this.objects.forEach((obj, idx)=> obj.on('pointerdown', ()=> this.tryInteract(idx)));

    this.updateDoorLock();
  }

  update(){
    const speed = 5;
    let dx = 0, dy = 0;
    if (this.cursors.left?.isDown)  dx = -1;
    if (this.cursors.right?.isDown) dx =  1;
    if (this.cursors.up?.isDown)    dy = -1;
    if (this.cursors.down?.isDown)  dy =  1;

    // movement
    this.player.x += dx*speed; this.player.y += dy*speed;

    // anim
    if (dx !== 0 || dy !== 0) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        this.player.play(dx > 0 ? 'walk-right' : 'walk-left', true);
      } else {
        this.player.play(dy > 0 ? 'walk-down' : 'walk-up', true);
      }
    } else {
      const last = this.player.anims.currentAnim?.key;
      this.player.anims.stop();
      if (last === 'walk-up') this.player.setFrame(4);
      else if (last === 'walk-right') this.player.setFrame(8);
      else if (last === 'walk-left') this.player.setFrame(12);
      else this.player.setFrame(0);
    }

    // clamp (origen 0.5,1)
    const GROUND_MARGIN = 0;
    const cam = this.cameras.main;
    const halfW = this.player.displayWidth/2;
    const minX = halfW;
    const maxX = cam.width - halfW;
    const minY = this.player.displayHeight;         // techo (pies no atraviesan el top)
    const maxY = cam.height - GROUND_MARGIN;        // piso
    this.player.x = Phaser.Math.Clamp(this.player.x, minX, maxX);
    this.player.y = Phaser.Math.Clamp(this.player.y, minY, maxY);

    // highlight (cercanía + hover) + ENTER
    let highlightIdx = -1;

    this.objects.forEach((object, idx) => {
      const ox = (object as any).x, oy = (object as any).y;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, ox, oy);
      const isImg = object instanceof Phaser.GameObjects.Image;
      const NEAR = 70;

      // helpers locales para el pulso de brillo + zoom
      const startPulse = (img: Phaser.GameObjects.Image) => {
        if (!img.getData('pulseTween')) {
          const tw = this.tweens.add({
            targets: img,
            alpha: { from: 1, to: 0.85 },
            yoyo: true,
            repeat: -1,
            duration: 220,
            ease: 'Sine.InOut'
          });
          img.setData('pulseTween', tw);
        }
        const base = img.getData('baseScale') ?? 1;
        img.setScale(base * 1.18);
        img.setTint(0xffff66);
      };

      const stopPulse = (img: Phaser.GameObjects.Image) => {
        const tw = img.getData('pulseTween');
        if (tw) { tw.stop(); img.setData('pulseTween', null); }
        img.setAlpha(1);
        const base = img.getData('baseScale') ?? 1;
        img.setScale(base);
      };

      if (d < NEAR) {
        highlightIdx = idx; // permite usar ENTER

        if (idx === 3) { // puerta
          if (isImg) (object as any).setTint(this.doorUnlocked ? 0x2ecc71 : 0xe74c3c);
        } else {         // minirretos
          if (isImg) {
            const img = object as Phaser.GameObjects.Image;
            img.setData('near', true);   // ← IMPORTANTE
            startPulse(img);
          }
        }
      } else {
        if (idx === 3) {
          if (isImg) (object as any).setTint(this.doorUnlocked ? 0x2ecc71 : 0x666666);
        } else {
          if (isImg) {
            const img = object as Phaser.GameObjects.Image;
            img.setData('near', false);  // ← IMPORTANTE
            // si TAMPOCO está en hover, vuelve a normal
            if (!img.getData('hover')) {
              stopPulse(img);
              const retoId = (idx + 1) as RetoId;
              const done = progress.retos[retoId];
              done ? img.setTint(0x95a5a6) : img.clearTint();
            }
          } else {
            const retoId = (idx + 1) as RetoId;
            const done = progress.retos[retoId];
            (object as any).setFillStyle(done ? 0x95a5a6 : 0xe67e22);
          }
        }
      }
    });

    if (highlightIdx !== -1 && Phaser.Input.Keyboard.JustDown(this.enterKey)) {
      this.tryInteract(highlightIdx);
    }

  }

  private tryInteract(idx: number){
    if (idx < 3){
      const retoId = (idx + 1) as RetoId;
      this.scene.pause();
      this.scene.launch('MiniRetoScene', { reto: retoId });
    } else if (idx === 3) {
      if (this.doorUnlocked) this.scene.start('FinalScene');
      else this.flashMessage('Completa los 3 retos para pasar.');
    }
  }

  private onRetoCompletado(){
    this.refreshProgressUI();
    this.updateDoorLock();
  }

  private updateDoorLock(){
    this.doorUnlocked = progress.allDone();
    this.door.setTint(this.doorUnlocked ? 0x2ecc71 : 0x666666);
  }

  private refreshProgressUI = () => {
    const done = Number(progress.retos[1]) + Number(progress.retos[2]) + Number(progress.retos[3]);
    this.progressText.setText(`Retos completados: ${done}/3`);
  }

  private flashMessage(msg: string){
    const t = this.add.text(this.cameras.main.centerX, this.cameras.main.centerY + 120, msg, {
      fontFamily:'sans-serif', fontSize:'18px', color:'#e74c3c', backgroundColor:'#ffffff',
      padding: {left:8, right:8, top:4, bottom:4}
    }).setOrigin(0.5).setDepth(9999);
    this.tweens.add({ targets: t, alpha: 0, duration: 1200, ease: 'Quad.easeOut', onComplete: ()=> t.destroy() });
  }

  shutdown(){
    this.game.events.off('reto-completado', this.onRetoCompletado, this);
    this.events.off(Phaser.Scenes.Events.WAKE, this.refreshProgressUI, this);
  }
}
