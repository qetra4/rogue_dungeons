window.restartGame = restartGame;
window.WIDTH = 30;
window.HEIGHT = 18;
window.TILE_SIZE = 36;
window.field = document.querySelector('.field');
window.map = [];
window.orizontalPassages = [];
window.verticalPassages = [];
let heroHealth = 100;
let heroAttackPower = 25;
let currentScore = 0;
let currentLevel = 1;

function initGame() {
    generateMap();
    generateRooms();
    generatePassages();
    placeSwords(2);
    placeHealthPotions(10);
    placeHero();
    placeEnemies(15);
    renderMap();
    const mapReadyEvent = new Event('mapReady');
    document.dispatchEvent(mapReadyEvent);
    gameplay(heroHealth, heroAttackPower, currentScore, currentLevel);
}

function renderMap() {
    field.innerHTML = '';
    window.map = map;
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            let tile = document.createElement('div');
            tile.classList.add('tile');
            tile.style.left = `${x * TILE_SIZE}px`;
            tile.style.top = `${y * TILE_SIZE}px`;
            if (map[y][x].type === 'empty') {
                tile.classList.add('tileN');
            } else if (map[y][x].type === 'sword') {
                tile.classList.add('tileSW');
            } else if (map[y][x].type === 'health-potion') {
                tile.classList.add('tileHP');
            } else if (map[y][x].type === 'person') {
                tile.classList.add('tileP');
            } else if (map[y][x].type === 'enemy') {
                tile.classList.add('tileE');
            }
            field.appendChild(tile);
        }
    }
}

$(document).ready(function() {
    initGame();
});

function restartGame() {
    document.querySelector('.stop-game-box').style.display = 'none';
    initGame();
}
