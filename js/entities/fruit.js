export default class Fruit extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'fruit');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setDepth(4);

    }
    update() {
    }
}
