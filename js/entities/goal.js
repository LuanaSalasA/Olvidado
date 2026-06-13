export default class Goal extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, goal) {
        super(scene, x, y, goal);
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.setDepth(4);
        this.setScale(0.5);
        this.refreshBody();

    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    update() {
    }
        
}