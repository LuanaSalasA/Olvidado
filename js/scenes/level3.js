import BaseScene from './BaseScene.js';

export default class Level3 extends BaseScene {
    constructor() {
        super('Level3');
    }

    preload() {
        super.preload();
        this.load.image('background3', 'img/game/nivel3.png');
    }

    create() {
        super.create();
        // Lógica específica para el nivel 3
        this.add.tileSprite(0, 0, 9513, 1745, 'background3').setOrigin(0, 0);
        this.scale.resize(9513, 1745);
        this.physics.world.setBounds(0, 0, 9513, 1745);
    
    }

    update() {
        super.update();
        // Lógica específica para el nivel 1
         // Verificar si el jugador ha alcanzado el borde derecho del nivel
        if (this.nextLevel) {
            // Cambiar a la escena del siguiente nivel
            console.log("¡Felicidades! Has completado el nivel 3.");
            this.nextLevel = false;
        }
    }

}