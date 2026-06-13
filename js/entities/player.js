export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.setCollideWorldBounds(true);
        this.setScale(0.5);
        this.setDepth(5);
        this.setBodySize(this.width, this.height);
        //this.cursors = this.input.keyboard.createCursorKeys();
    }
    
    //ia, inicializar controles
    initializeControls(scene) {
        // Habilitar controles
        this.cursors = scene.input.keyboard.createCursorKeys();
    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    update() {
        this.setVelocityX(0);

        if (this.cursors.left.isDown) {
            this.setVelocityX(-400);
            this.flipX = true;

            if (this.body.blocked.down) {

                if (!this.anims.isPlaying || this.anims.currentAnim.key !== 'walk') {
                    this.anims.play('walk');
                }
            }

        } else if (this.cursors.right.isDown) {

            this.setVelocityX(400);
            this.flipX = false;

            if (this.body.blocked.down) {
                
                if (!this.anims.isPlaying || this.anims.currentAnim.key !== 'walk') {
                    this.anims.play('walk');
                }
            }

        } else if (this.body.blocked.down) {

            this.anims.stop('walk');
            this.setFrame(14); // Frame estático

        }

        // Salto
        if (this.cursors.up.isDown && this.body.blocked.down) {
            this.setVelocityY(-1100);
        }

        // Si el jugador está en el aire
        if (!this.body.blocked.down) {
            if (this.body.velocity.y < 0) {
                // Ascendiendo
                if (!this.anims.isPlaying || this.anims.currentAnim.key !== 'jumpUp') {
                    this.anims.play('jumpUp');
                }
            } else if (this.body.velocity.y > 0) {
                // Descendiendo
                if (!this.anims.isPlaying || this.anims.currentAnim.key !== 'fallDown') {
                    this.anims.play('fallDown');
                }
            }
        }
    }
}