export default class Arbusto extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'arbusto');

        scene.add.existing(this);
        scene.physics.add.existing(this, true);
        this.setDepth(4);
        this.setScale(1);
        this.refreshBody();
    }

    update() {
    }
}
