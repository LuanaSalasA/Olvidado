import Level1 from './scenes/level1.js';
import Level2 from './scenes/level2.js';
import Level3 from './scenes/level3.js';

const config = {
    type: Phaser.AUTO,
    width: 1366,
    height: 768,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 1000 },
            debug: true
        }
    },
    scene: [Level1, Level2, Level3] // Registra las escenas
};

const game = new Phaser.Game(config);