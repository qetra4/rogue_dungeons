function gameplay(heroHealth, heroAttackPower, currentScore, currentLevel) {
    let map = window.map;
    let heroPosition = window.heroPosition;
    const scoreElement = document.querySelector('.current_res');
    $(document).keydown(function(event) {
        console.log(`Key pressed: ${event.key}`);
        switch (event.key) {
            case 'a':
                updateHeroPosition(heroPosition.x - 1, heroPosition.y);
                break;
            case 'd':
                updateHeroPosition(heroPosition.x + 1, heroPosition.y);
                break;
            case 'w':
                updateHeroPosition(heroPosition.x, heroPosition.y - 1);
                break;
            case 's':
                updateHeroPosition(heroPosition.x, heroPosition.y + 1);
                break;
            case 'ф':
                updateHeroPosition(heroPosition.x - 1, heroPosition.y);
                break;
            case 'в':
                updateHeroPosition(heroPosition.x + 1, heroPosition.y);
                break;
            case 'ц':
                updateHeroPosition(heroPosition.x, heroPosition.y - 1);
                break;
            case 'ы':
                updateHeroPosition(heroPosition.x, heroPosition.y + 1);
                break;                
            case ' ': 
                attackEnemies();
                break;
        }
    });

    function updateHeroPosition(newX, newY) {
        if (newX >= 0 && newX < WIDTH && newY >= 0 && newY < HEIGHT && map[newY][newX].type !== 'wall' && map[newY][newX].type !== 'enemy') {
            if (map[newY][newX].type === 'health-potion') {
                heroHealth = 100;
                currentScore += 10;
                scoreElement.textContent = `Уровень ${currentLevel}. Текущие очки: ${currentScore}`;
                map[newY][newX].type = 'empty'; 
                var audio = new Audio();
                audio.src = 'sounds/sound-P.mp3';
                audio.autoplay = true;
            }
            if (map[newY][newX].type === 'sword') {
                heroAttackPower += 50; 
                currentScore += 20;
                scoreElement.textContent = `Уровень ${currentLevel}. Текущие очки: ${currentScore}`;
                map[newY][newX].type = 'empty'; 
            }
            map[heroPosition.y][heroPosition.x].type = 'empty';
            heroPosition.x = newX;
            heroPosition.y = newY;
            map[heroPosition.y][heroPosition.x].type = 'person';
            moveEnemies(); 
        }
    }

    function attackEnemies() {
        const directions = [
            { x: -1, y: 0 }, 
            { x: 1, y: 0 },
            { x: 0, y: -1 },
            { x: 0, y: 1 },
            { x: -1, y: -1 },
            { x: 1, y: 1 }, 
            { x: -1, y: 1 }, 
            { x: 1, y: -1 } 
        ];
    
        directions.forEach(dir => {
            const newX = heroPosition.x + dir.x;
            const newY = heroPosition.y + dir.y;
            if (
                newX >= 0 && newX < WIDTH &&
                newY >= 0 && newY < HEIGHT &&
                map[newY][newX].type === 'enemy'
            ) {
                updateEnemyHealth(newX, newY, heroAttackPower);
            }
        });
    
        moveEnemies();
    }

    function updateEnemyHealth(x, y, damage) {
        const enemy = map[y][x];
        if (enemy && enemy.type === 'enemy') {
            enemy.health -= damage;
            console.log(`Враг получил урон: ${damage}. Здоровье врага: ${enemy.health}`);
    
            if (enemy.health <= 0) {
                map[y][x] = { type: 'empty' }; 
                console.log('Враг уничтожен!');
                currentScore += 100;
                scoreElement.textContent = `Уровень ${currentLevel}. Текущие очки: ${currentScore}`;
            }

            const enemyTile = document.querySelector(
                `.field .tile[style="left: ${x * TILE_SIZE}px; top: ${y * TILE_SIZE}px;"]`
            );
    
            if (enemyTile) {
                const healthBar = enemyTile.querySelector('.health');
                if (healthBar) {
                    const healthPercentage = (enemy.health / 100) * 100;
                    healthBar.style.width = `${healthPercentage}%`;
                }
            }
        }
    }

    function moveEnemies() {
        const directions = [
            { x: -1, y: 0 },
            { x: 1, y: 0 }, 
            { x: 0, y: -1 },
            { x: 0, y: 1 }
        ];
    
        const newEnemyPositions = [];
    
        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                if (map[y][x].type === 'enemy') {
                    const dir = directions[Math.floor(Math.random() * directions.length)];
                    const newX = x + dir.x;
                    const newY = y + dir.y;
    
                    if (
                        newX >= 0 && newX < WIDTH &&
                        newY >= 0 && newY < HEIGHT &&
                        map[newY][newX].type === 'empty'
                    ) {
                        newEnemyPositions.push({
                            oldX: x,
                            oldY: y,
                            newX: newX,
                            newY: newY,
                            health: map[y][x].health 
                        });
                    }

                    checkAndAttackHero(x, y);
                }
            }
        }
    
        newEnemyPositions.forEach(pos => {
            map[pos.oldY][pos.oldX] = { type: 'empty' };
            map[pos.newY][pos.newX] = { type: 'enemy', health: pos.health, healthBar: null };
        });
    
        renderMap();
    }
        
    function checkAndAttackHero(x, y) {
        const directions = [
            { x: -1, y: 0 },
            { x: 1, y: 0 },
            { x: 0, y: -1 },
            { x: 0, y: 1 } 
        ];

        const damage = 25;

        for (const dir of directions) {
            const newX = x + dir.x;
            const newY = y + dir.y;

            if (
                newX >= 0 && newX < WIDTH &&
                newY >= 0 && newY < HEIGHT &&
                map[newY][newX].type === 'person'
            ) {

                heroHealth -= damage;
                console.log(`Герой атакован! Здоровье героя: ${heroHealth}`);

                if (heroHealth <= 0) {
                    heroHealth = 0;
                    gameOver();
                }

                updateHeroHealth(heroHealth);
            }
        }
    }

    function gameOver() {
        const fieldBox = document.querySelector('.field-box');
        const bigBukviWrapper = document.querySelector('.big-bukvi-wrapper');
        const finalScoreElement = document.querySelector('.final_score');
        if (fieldBox) fieldBox.style.display = 'none';
        if (bigBukviWrapper) bigBukviWrapper.style.display = 'none';
        
        const stopGameBox = document.querySelector('.stop-game-box');
        if (stopGameBox) {
            finalScoreElement.textContent = `Набрано очков: ${currentScore}`;            
            stopGameBox.style.display = 'flex';
            stopGameBox.style.opacity = '0';
            stopGameBox.style.transition = 'opacity 0.5s ease-in-out';
            
            setTimeout(() => {
                stopGameBox.style.opacity = '1';
            }, 10);
        }
    }

    function updateHeroHealth(newHealth) {
        heroHealth = newHealth;
        if (heroHealth < 0) heroHealth = 0;

        const heroTile = document.querySelector('.field .tileP');
        if (heroTile) {
            const healthBar = heroTile.querySelector('.health');
            if (healthBar) {
                const healthPercentage = (heroHealth / 100) * 100;
                healthBar.style.width = `${healthPercentage}%`;
            }
        }
    }

    document.addEventListener('mapReady', function() {
        if (window.initialMap) {
            initializeMap(window.initialMap);
        }
    });
};
