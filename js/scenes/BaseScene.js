import Enemy from '../entities/enemy.js';
import Player from '../entities/player.js';
import Arbusto from '../entities/arbusto.js';
import Fruit from '../entities/fruit.js';
import Platform from '../entities/platform.js';
export default class BaseScene extends Phaser.Scene {
    constructor(key) {
        super(key);
    }

    init() {
        this.playerSpeed = 300;
        this.playerJump = -500;
        this.playerLives = 3;
        this.isProtected = false;
        this.nextLevel = false;
    }

    preload() {
        this.load.image('ground', 'img/game/plataforma.png');
        this.load.image('ground2', 'img/game/plataforma-aerea.png');
        this.load.image('arbusto', 'img/game/arbusto.png');
        this.load.image('casa', 'img/game/casa.png');
        this.load.image('tienda', 'img/game/tienda.png');
        this.load.spritesheet('player', 'img/game/personaje.png', {
            frameWidth: 271,
            frameHeight: 279,
            margin: 0,
            spacing: 3
        });
        this.load.spritesheet('wolf', 'img/game/lobo.png', {
            frameWidth: 559,
            frameHeight: 235,
            margin: 0,
            spacing: 3
        });

        this.load.spritesheet('arbustoFrutal', 'img/game/arbustoFrutal.png', {
            frameWidth: 336,
            frameHeight: 179,
            margin: 0,
            spacing: 3
        });

        this.load.spritesheet('memory', 'img/game/mariposa.png', {
            frameWidth: 147,
            frameHeight: 143,
            margin: 0,
            spacing: 3
        });
    }

    create() {
        // Lógica común de creación
        this.playerLives = 3; // Inicializa aquí las vidas del jugador
        this.isProtected = false; // Estado de protección del jugador
        this.safeZone = false; // Estado de la zona segura
        this.nextLevel = false; // Estado de cambio de nivel
        
        // Animación del jugador
        this.anims.create({
            key: 'walk',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 13 }),
            frameRate: 20,
            yoyo: false,
            repeat: -1,
        });
        
        this.anims.create({
            key: 'jumpUp',  // Ascenso
            frames: [{ key: 'player', frame: 23 }],
            frameRate: 10,
            repeat: 0
        });
        
        this.anims.create({
            key: 'fallDown',  // Caída
            frames: [{ key: 'player', frame: 24 }],
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'protected',  // Caída
            frames: [{ key: 'player', frame: 16 }],
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'walkwolf',
            frames: this.anims.generateFrameNumbers('wolf', { start: 12, end: 17 }),
            frameRate: 5,
            yoyo: false,
            repeat: -1,
        });

        this.anims.create({
            key: 'runwolf',
            frames: this.anims.generateFrameNumbers('wolf', { start: 0, end: 11 }),
            frameRate: 20,
            yoyo: false,
            repeat: -1,
        });

        this.anims.create({
            key: 'aleteo',
            frames: this.anims.generateFrameNumbers('memory', { start: 0, end: 2 }),
            frameRate: 6,
            yoyo: true,
            repeat: 1,
        });

        this.anims.create({
            key: 'fruta0',  
            frames: [{ key: 'arbustoFrutal', frame: 2 }],
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'fruta1',  
            frames: [{ key: 'arbustoFrutal', frame: 1 }],
            frameRate: 5,
            repeat: 0
        });

        this.anims.create({
            key: 'fruta2',  
            frames: [{ key: 'arbustoFrutal', frame: 0 }],
            frameRate: 5,
            repeat: 0
        });
        
        this.player=new Player(this, 100, 450, 'player');

       /* this.enemies = this.physics.add.group({
            key: 'wolf',
            repeat: 0,
            setXY: { x: 400, y: 100, stepX: 400 }
        });


        /*this.enemies.children.iterate(function (enemy) {
            enemy.minX = enemy.x - 100;
            enemy.maxX = enemy.x + 100;
            enemy.direction = 1;
            enemy.setCollideWorldBounds(true);
            enemy.setVelocityX(100);
            enemy.setDepth(4);
            enemy.setScale(0.5);
        });*/

        //this.platforms = this.physics.add.staticGroup();
        //this.platforms.create(683, 768 - 55, 'ground');
        //this.platforms.create(430, 384, 'ground2');

        /*let memoria = this.add.sprite(183, 284, 'memorias');
        memoria.setDepth(4);

        let arbol = this.add.sprite(1283, 353, 'arbol');
        arbol.setDepth(4);

        let arbolFrutal = this.add.sprite(583, 84, 'arbolfrutal');
        arbolFrutal.setDepth(4);

        this.bushes = this.physics.add.staticGroup();
        this.bushes.create(983, 618, 'arbusto').setScale(1).refreshBody().setDepth(4);
        */
        
        /*
        this.physics.add.overlap(this.player, this.arbustos, () => {
            if (!this.safeZone) {
                this.safeZone = true;
                console.log("¡Estás en una zona segura!");
            }
        }, null, this);*/

        
        /*
        this.goal=this.physics.add.staticGroup();
        //this.goal.create(974, 516, 'casa').setScale(0.5).refreshBody().setDepth(4);
        this.goal.create(1251, 610, 'tienda').setScale(0.25).refreshBody().setDepth(4);
        */
        
        //y falta esto
        /*this.physics.add.overlap(this.player, this.goal, () => {
            this.nextLevel = true;
        }, null, this);*/

        // Colisiones entre el jugador y las plataformas
        //this.physics.add.collider(this.player, this.platform);

        // Colisiones con plataformas
        //this.physics.add.collider(this.enemies, this.platforms);

        // Inicializa el texto para mostrar las vidas
        /*this.livesText = this.add.text(16, 16, `Vidas: ${this.playerLives}`, {
        fontSize: '32px',
        fill: '#fff'
        });*/

        /*this.physics.add.overlap(this.player, this.enemies, (player, enemy) => {
            console.log("¡El jugador fue atrapado!");

            if (this.isProtected) {
                console.log("Jugador protegido, no se resta vida.");
                return;
            }
    
            this.playerLives -= 1; // Resta una vida
            this.livesText.setText(`Vidas: ${this.playerLives}`); // Actualiza el texto
    
            // Alejar al jugador 100 píxeles del enemigo
            if (player.x < enemy.x) {
                // Jugador a la izquierda del enemigo: se mueve hacia la izquierda
                player.x -= 100;
            } else {
                // Jugador a la derecha del enemigo: se mueve hacia la derecha
                player.x += 100;
            }
    
            // Opcional: Alejar también en el eje Y si es necesario
            if (player.y < enemy.y) {
                player.y -= 50; // Ajusta el valor según tu diseño
            } else {
                player.y += 50; // Ajusta el valor según tu diseño
            }
    
            if (this.playerLives <= 0) {
                console.log("¡Game Over! Reiniciando...");
                this.scene.restart(); // Reinicia la escena
            } else {
                console.log("El jugador fue atrapado. Vidas restantes:", this.playerLives);
            }

        });*/

        //this.cursors = this.input.keyboard.createCursorKeys();
        this.player.initializeControls(this);
        
        this.input.keyboard.on('keydown-SPACE', () => {
            if (this.safeZone) {
                this.isProtected = !this.isProtected;
                this.player.setDepth(this.isProtected ? 3 : 6);
                console.log(`Protección: ${this.isProtected ? 'Activada' : 'Desactivada'}`);
            } else {
                console.log("No estás en una zona segura, no puedes activar la protección.");
            }
        });

        //get coordinates to position elements
        this.input.on('pointerdown', function (pointer) {
            console.log("🦐" + pointer.x, pointer.y);
        });
    }

    //creado por ia, para reducir iteraciones
    spawnEnemies(enemyConfigs) {
        this.enemies = this.physics.add.group();

        // Crear enemigos según las configuraciones
        enemyConfigs.forEach((config) => {
            const enemy = new Enemy(this, config.x, config.y);
            this.enemies.add(enemy);
        });

        // Configurar colisiones (siempre iguales en todos los niveles)
        this.physics.add.collider(this.enemies, this.enemies); // Enemigos colisionan entre sí
        this.physics.add.collider(this.enemies, this.platforms); // Enemigos colisionan con plataformas
        this.physics.add.overlap(this.player, this.enemies, (player, enemy) => {
            console.log("¡El jugador fue atrapado!");

            if (this.isProtected) {
                console.log("Jugador protegido, no se resta vida.");
                return;
            }
    
            this.playerLives -= 1; // Resta una vida
            this.livesText.setText(`Vidas: ${this.playerLives}`); // Actualiza el texto
    
            // Alejar al jugador 100 píxeles del enemigo
            if (player.x < enemy.x) {
                // Jugador a la izquierda del enemigo: se mueve hacia la izquierda
                player.x -= 100;
            } else {
                // Jugador a la derecha del enemigo: se mueve hacia la derecha
                player.x += 100;
            }
    
            // Opcional: Alejar también en el eje Y si es necesario
            if (player.y < enemy.y) {
                player.y -= 50; // Ajusta el valor según tu diseño
            } else {
                player.y += 50; // Ajusta el valor según tu diseño
            }
    
            if (this.playerLives <= 0) {
                console.log("¡Game Over! Reiniciando...");
                this.scene.restart(); // Reinicia la escena
            } else {
                console.log("El jugador fue atrapado. Vidas restantes:", this.playerLives);
            }

        });
    }
    
    spawnArbusto(arbustoConfigs) {
        this.arbustos = this.physics.add.staticGroup();

        // Crear enemigos según las configuraciones
        arbustoConfigs.forEach((config) => {
            const arbusto = new Arbusto(this, config.x, config.y);
            this.arbustos.add(arbusto);
        });

        this.physics.add.overlap(this.player, this.arbustos, () => {
            if (!this.safeZone) {
                this.safeZone = true;
                console.log("¡Estás en una zona segura!");
            }
        }, null, this);

    }

    spawnFruit(fruitConfigs) {
        this.fruits = this.physics.add.group();

        // Crear enemigos según las configuraciones
        fruitConfigs.forEach((config) => {
            const fruit = new Fruit(this, config.x, config.y);
            this.fruits.add(fruit);
        });
        
    }

    spawnMemory(memoryConfigs) {
        this.memories = this.physics.add.group();

        // Crear enemigos según las configuraciones
        memoryConfigs.forEach((config) => {
            const memory = new Memory(this, config.x, config.y);
            this.memories.add(memory);
        });
        
    }
    
    spawnPlatform(platformConfigs) {
        this.platforms = this.physics.add.staticGroup();

        // Crear enemigos según las configuraciones
        platformConfigs.forEach((config) => {
            const platform = new Platform(this, config.x, config.y, config.texture);
            this.platforms.add(platform);
        });
        
        this.physics.add.collider(this.player, this.platforms);
    }

    setPlayerPosition(x, y) {
        this.player.setPosition(x, y);
    }

    update() {
        // Movimiento del jugador (bloqueado si está protegido)
        if (!this.isProtected) {
            this.player.update();
        } else {
            // Evita el movimiento y muestra el estado protegido
            this.player.setVelocityX(0);
        }
    

        
            // Lógica de movimiento de los enemigos
            /*this.enemies.children.iterate(function (enemy) {
                if (!enemy || !enemy.body) return; // Verifica que 'enemy' existe
                
                // Verifica si el jugador está protegido
                if (this.isProtected) {
                    enemy.chasing = false; // Deja de perseguir
                    enemy.update(); // Vuelve a su movimiento normal de patrullaje
                    return;
                }

                // Calcula la distancia al jugador
                let distanceToPlayer = Phaser.Math.Distance.Between(
                    enemy.x,
                    enemy.y,
                    this.player.x,
                    this.player.y
                );
            
                if (distanceToPlayer < 350) {
                    enemy.chasing = true;
                    enemy.setVelocityX(this.player.x > enemy.x ? 300 : -300);
                    enemy.flipX = this.player.x < enemy.x;
                    if (!enemy.anims.isPlaying || enemy.anims.currentAnim?.key !== 'runwolf') {
                        enemy.anims.play('runwolf');
                    }
                } else {
                    enemy.chasing = false;
                    /*if (enemy.x <= enemy.minX) {
                        enemy.setVelocityX(100);
                        enemy.flipX = false;
                    } else if (enemy.x >= enemy.maxX) {
                        enemy.setVelocityX(-100);
                        enemy.flipX = true;
                    }
                    if (!enemy.anims.isPlaying || enemy.anims.currentAnim?.key !== 'walkwolf') {
                        enemy.anims.play('walkwolf');
                    }
                }

                /*if(!enemy.chasing){
                    enemy.update();
                    //console.log("No te estoy persiguiendo");
                }

            }, this);*/
            
        // Lógica de patrullaje y persecución de enemigos
        this.enemies.children.iterate((enemy) => {
            let distanceToPlayer = Phaser.Math.Distance.Between(
                enemy.x,
                enemy.y,
                this.player.x,
                this.player.y
            );

            if (distanceToPlayer < 350) {
                enemy.startChasing();
                enemy.setVelocityX(this.player.x > enemy.x ? 300 : -300);
                enemy.flipX = this.player.x < enemy.x;
                if (!enemy.anims.isPlaying || enemy.anims.currentAnim?.key !== 'runwolf') {
                    enemy.anims.play('runwolf');
                }
            } else {
                enemy.stopChasing();
            }

            enemy.update();
        });
        

        // Cambiar el color o la apariencia del jugador al estar protegido
        if (this.isProtected) {
            this.player.setTint(0x808080); // Color verde (protegido)
            this.player.anims.play('protected');
        } else {
            this.player.clearTint(); // Sin color (no protegido)
        }


        //Creado con ia,  "para que vuelza a ser false el safezone cuando ya no este colisionando el arbusto

        let isOverlappingBush = this.physics.overlap(this.player, this.arbustos);

        if (!isOverlappingBush && this.safeZone) {
            this.safeZone = false;
            console.log("Has salido de la zona segura.");
        }

    }

    
}