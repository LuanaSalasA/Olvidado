export default class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'enemy');

        // Agregar enemigo a la escena y al sistema de físicas
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Configuración inicial
        this.minX = this.x - 100;
        this.maxX = this.x + 100;
        this.direction = 1;
        this.setCollideWorldBounds(true);
        this.setVelocityX(100);
        this.setDepth(4);
        this.setScale(0.5);
        this.setBodySize(559, 235);
        //this.body.setSize(559, 235);
        this.body.setOffset(0, 0);
        this.refreshBody();
        this.flipX = false;
        this.chasing = false;
        this.patrolling = true; // Booleano para controlar el patrullaje
        //this.setBounce(1); // Rebota contra límites
    }

    update() {
        if (this.patrolling) {
            console.log('Patrullando');
            // Lógica de patrullaje
            if (this.x <= this.minX) {
                this.setVelocityX(100);
                this.flipX = false;
            } else if (this.x >= this.maxX) {
                this.setVelocityX(-100);
                this.flipX = true;
            }
            if (!this.anims.isPlaying || this.anims.currentAnim?.key !== 'walkwolf') {
                this.anims.play('walkwolf');
            }
        }
    }

    startChasing() {
        this.chasing = true;
        this.patrolling = false;
    }

    stopChasing() {
        this.chasing = false;
        this.patrolling = true;
    }
}
