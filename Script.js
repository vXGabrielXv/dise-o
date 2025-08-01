  // Crear estrellas animadas
        function createStars() {
            const starsContainer = document.getElementById('stars');
            for (let i = 0; i < 100; i++) {
                const star = document.createElement('div');
                star.className = 'star';
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.animationDelay = Math.random() * 3 + 's';
                starsContainer.appendChild(star);
            }
        }

        // Navegación entre secciones
        function showSection(sectionId) {
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        }

        // Juego de Nave Espacial
        class SpaceGame {
            constructor() {
                this.canvas = document.getElementById('gameCanvas');
                this.ctx = this.canvas.getContext('2d');
                this.score = 0;
                this.gameRunning = false;
                
                this.player = {
                    x: this.canvas.width / 2,
                    y: this.canvas.height - 50,
                    width: 30,
                    height: 30,
                    speed: 5
                };
                
                this.bullets = [];
                this.asteroids = [];
                this.keys = {};
                
                this.init();
            }
            
            init() {
                this.bindEvents();
                this.gameRunning = true;
                this.spawnAsteroid();
                this.gameLoop();
            }
            
            bindEvents() {
                document.addEventListener('keydown', (e) => {
                    this.keys[e.code] = true;
                });
                
                document.addEventListener('keyup', (e) => {
                    this.keys[e.code] = false;
                });
            }
            
            spawnAsteroid() {
                if (!this.gameRunning) return;
                
                this.asteroids.push({
                    x: Math.random() * (this.canvas.width - 30),
                    y: -30,
                    width: 30,
                    height: 30,
                    speed: 2 + Math.random() * 3
                });
                
                setTimeout(() => this.spawnAsteroid(), 2000);
            }
            
            update() {
                // Mover jugador
                if (this.keys['ArrowLeft'] && this.player.x > 0) {
                    this.player.x -= this.player.speed;
                }
                if (this.keys['ArrowRight'] && this.player.x < this.canvas.width - this.player.width) {
                    this.player.x += this.player.speed;
                }
                
                // Disparar
                if (this.keys['Space']) {
                    this.bullets.push({
                        x: this.player.x + this.player.width / 2,
                        y: this.player.y,
                        width: 3,
                        height: 10,
                        speed: 7
                    });
                    this.keys['Space'] = false; // Evitar disparo automático
                }
                
                // Actualizar balas
                this.bullets = this.bullets.filter(bullet => {
                    bullet.y -= bullet.speed;
                    return bullet.y > -bullet.height;
                });
                
                // Actualizar asteroides
                this.asteroids = this.asteroids.filter(asteroid => {
                    asteroid.y += asteroid.speed;
                    return asteroid.y < this.canvas.height;
                });
                
                // Detectar colisiones
                this.checkCollisions();
            }
            
            checkCollisions() {
                this.bullets.forEach((bullet, bulletIndex) => {
                    this.asteroids.forEach((asteroid, asteroidIndex) => {
                        if (bullet.x < asteroid.x + asteroid.width &&
                            bullet.x + bullet.width > asteroid.x &&
                            bullet.y < asteroid.y + asteroid.height &&
                            bullet.y + bullet.height > asteroid.y) {
                            
                            this.bullets.splice(bulletIndex, 1);
                            this.asteroids.splice(asteroidIndex, 1);
                            this.score += 10;
                            document.getElementById('score').textContent = `Puntuación: ${this.score}`;
                        }
                    });
                });
            }
            
            draw() {
                // Limpiar canvas
                this.ctx.fillStyle = 'rgba(0, 0, 20, 0.3)';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                // Dibujar jugador (nave)
                this.ctx.fillStyle = '#00ff88';
                this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
                
                // Dibujar balas
                this.ctx.fillStyle = '#0088ff';
                this.bullets.forEach(bullet => {
                    this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
                });
                
                // Dibujar asteroides
                this.ctx.fillStyle = '#ff4444';
                this.asteroids.forEach(asteroid => {
                    this.ctx.fillRect(asteroid.x, asteroid.y, asteroid.width, asteroid.height);
                });
            }
            
            gameLoop() {
                if (!this.gameRunning) return;
                
                this.update();
                this.draw();
                requestAnimationFrame(() => this.gameLoop());
            }
        }

        // Simulador Python
        const pythonCommands = {
            'explorar()': () => 'Explorando el sector 7-G... ¡Encontraste un planeta habitable! 🪐',
            'crear_planeta()': () => 'Creando nuevo planeta... Planeta "Pythonia" generado exitosamente! 🌍',
            'calcular_distancia()': () => 'Calculando distancia a Alpha Centauri: 4.37 años luz ⭐',
            'nave_status()': () => 'Estado de la nave: ✅ Motores: OK | ✅ Escudos: 100% | ✅ Combustible: 87%',
            'help()': () => 'Comandos disponibles: explorar(), crear_planeta(), calcular_distancia(), nave_status()',
            'print("Hola Galaxia!")': () => 'Hola Galaxia!',
            'import space': () => 'Módulo space importado exitosamente 🚀',
            'len("Python")': () => '6',
            'sum([1,2,3,4,5])': () => '15'
        };

        function executePythonCommand() {
            const input = document.getElementById('pythonInput');
            const terminal = document.getElementById('pythonTerminal');
            const command = input.value.trim();
            
            if (command) {
                // Mostrar comando
                terminal.innerHTML += `<div>>>> ${command}</div>`;
                
                // Ejecutar comando
                if (pythonCommands[command]) {
                    terminal.innerHTML += `<div style="color: #00ff88;">${pythonCommands[command]()}</div>`;
                } else if (command.startsWith('print(')) {
                    const match = command.match(/print\("(.+)"\)/);
                    if (match) {
                        terminal.innerHTML += `<div style="color: #00ff88;">${match[1]}</div>`;
                    } else {
                        terminal.innerHTML += `<div style="color: #ff4444;">Error: Sintaxis incorrecta</div>`;
                    }
                } else {
                    terminal.innerHTML += `<div style="color: #ff4444;">Comando no reconocido. Usa help() para ver comandos disponibles.</div>`;
                }
                
                input.value = '';
                terminal.scrollTop = terminal.scrollHeight;
            }
        }

        function handlePythonEnter(event) {
            if (event.key === 'Enter') {
                executePythonCommand();
            }
        }

        // Inicializar todo
        document.addEventListener('DOMContentLoaded', () => {
            createStars();
            new SpaceGame();
        });