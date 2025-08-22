import Phaser from 'phaser';

export default class FinalScene extends Phaser.Scene {
    constructor() {
        super({ key: 'FinalScene' });
    }

    create() {
        this.add.text(
            this.cameras.main.centerX,
            this.cameras.main.centerY,
            '¡GANASTE!',
            {
                fontSize: '48px',
                color: '#000',
            }
        ).setOrigin(0.5);
    }
}