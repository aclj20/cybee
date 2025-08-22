import Phaser from 'phaser';
import Preload from './scenes/Preload';
import Scene1 from './scenes/Scene1';
import MiniRetoScene from './scenes/MiniRetoScene';
import FinalScene from './scenes/FinalScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#ffffff',
  scene: [Preload, Scene1, MiniRetoScene, FinalScene],
  render: { pixelArt: true, antialias: false },
  scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
};

new Phaser.Game(config);
