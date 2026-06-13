import BaseScene from './BaseScene.js';

export default class Level2 extends BaseScene {
    constructor() {
        super('Level2');
    }

    preload() {
        super.preload();
        this.load.image('background2', 'img/game/nivel2.png');
    }

    create() {
        super.create();
        // Lógica específica para el nivel 2
        this.add.tileSprite(0, 0, 8157, 1406, 'background2').setOrigin(0, 0);
        this.scale.resize(8157, 1406);
        this.physics.world.setBounds(0, 0, 8157, 1406);
    
    }

    update() {
        super.update();
        // Lógica específica para el nivel 1
         // Verificar si el jugador ha alcanzado el borde derecho del nivel
        if (this.nextLevel) {
            // Cambiar a la escena del siguiente nivel
            this.scene.start('Level3'); 
            console.log("¡Felicidades! Has completado el nivel 2.");
            this.nextLevel = false;
        }
    }

}