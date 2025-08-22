import Phaser from 'phaser';
import { ASSETS } from '../config/assets';

export default class Preload extends Phaser.Scene {
  constructor(){ super('Preload'); }
  preload(){

    const url01 = new URL('../player/assets/01.png', import.meta.url).toString();
    const url02 = new URL('../player/assets/02.png', import.meta.url).toString();
    this.load.spritesheet(ASSETS.player.leftUpDown, url01, { frameWidth: ASSETS.player.frame, frameHeight: ASSETS.player.frame });
    this.load.spritesheet(ASSETS.player.right, url02, { frameWidth: ASSETS.player.frame, frameHeight: ASSETS.player.frame });

    const bg = new URL('../player/assets/bg-scene1.jpg', import.meta.url).toString();
    this.load.image(ASSETS.bg.scene1, bg);

    
    const obj1 = new URL('../player/assets/03.png', import.meta.url).toString();
    const obj2 = new URL('../player/assets/04.png', import.meta.url).toString();
    const obj3 = new URL('../player/assets/05.png', import.meta.url).toString();;
    this.load.image(ASSETS.interactables.obj1, obj1);
    this.load.image(ASSETS.interactables.obj2, obj2);
    this.load.image(ASSETS.interactables.obj3, obj3);

    const door = new URL('../player/assets/06.png', import.meta.url).toString(); 
    this.load.image(ASSETS.interactables.door, door);

  }
  create(){
    this.scene.start('Scene1');
  }
}
