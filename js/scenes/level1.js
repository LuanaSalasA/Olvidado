import BaseScene from './BaseScene.js';

export default class Level1 extends BaseScene {
    constructor() {
        super('Level1');
    }

    preload() {
        super.preload();
        this.load.image('background1', 'img/game/nivel1.png');
    }

    create() {
        super.create();
        // Lógica específica para el nivel 1
        this.add.tileSprite(0, 0, 5460, 1406, 'background1').setOrigin(0, 0);
        this.scale.resize(5430, 1406);
        this.physics.world.setBounds(0, 0, 5460, 1406);
        
        const platformConfigs = [
            {x: 683, y: 1349, texture:'ground'},
            {x: 2049, y: 1349, texture:'ground'},
            {x: 3415, y: 1349, texture:'ground'},
            {x: 4781, y: 1349, texture:'ground'},
            {x: 1149, y: 909, texture:'ground2'},
            {x: 2549, y: 509, texture:'ground2'},
            {x: 3049, y: 909, texture:'ground2'},
            {x: 4381, y: 909, texture:'ground2'}
        ];

        this.spawnPlatform(platformConfigs);

        const enemiesConfigs = [
            {x: 1149, y: 700},
            {x: 3415, y: 1000}
        ];

        this.spawnEnemies(enemiesConfigs);

        this.goal=this.physics.add.staticGroup();
        this.goal.create(5051, 1250, 'tienda').setScale(0.25).refreshBody().setDepth(4);
        this.physics.add.overlap(this.player, this.goal, () => {
            this.nextLevel = true;
        }, null, this);

        this.livesText = this.add.text(16, 16, `Vidas: ${this.playerLives}`, {
            fontSize: '32px',
            fill: '#fff'
        });

    }

    update() {
        super.update();
        // Lógica específica para el nivel 1
         // Verificar si el jugador ha alcanzado el borde derecho del nivel
        if (this.nextLevel) {
            // Cambiar a la escena del siguiente nivel
            this.scene.start('Level2'); 
            this.nextLevel = false;
            console.log("¡Felicidades! Has completado el nivel 1.");
        }
    }

    
}