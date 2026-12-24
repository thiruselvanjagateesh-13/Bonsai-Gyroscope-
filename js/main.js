import { InputHandler } from './utils/input.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const input = new InputHandler(canvas);

const MAX_DELTA_TIME = 0.1; // Cap delta time at 100ms to prevent large jumps on tab switch
let lastTime = 0;

const GAME_STATES = Object.freeze({
    MENU: 'MENU',
    PLAYING: 'PLAYING',
    WIN: 'WIN',
    LOSE: 'LOSE',
});

let currentState = GAME_STATES.MENU;

function setState(newState) {
    currentState = newState;
}

function resetGame() {
    // Reset player, score, entities, etc. here
    setState(GAME_STATES.PLAYING);
}

function update(dt) {
    switch (currentState) {
        case GAME_STATES.MENU:
            if (input.wasKeyPressed('Enter') || input.wasKeyPressed('Space') || input.mouse.wasClicked) {
                resetGame();
            }
            break;

        case GAME_STATES.PLAYING:
            // Update gameplay using dt and input
            break;

        case GAME_STATES.WIN:
        case GAME_STATES.LOSE:
            if (input.wasKeyPressed('Enter') || input.wasKeyPressed('KeyR') || input.mouse.wasClicked) {
                resetGame();
            }
            break;
    }
}

function drawCenteredText(text, y, font = '24px system-ui, sans-serif', color = '#cdd6f4') {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.fillText(text, canvas.width / 2, y);
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#1e1e2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    switch (currentState) {
        case GAME_STATES.MENU:
            drawCenteredText('2D GAME', canvas.height / 2 - 30, 'bold 42px system-ui, sans-serif', '#cdd6f4');
            drawCenteredText('Press Enter, Space, or Click to Start', canvas.height / 2 + 20, '20px system-ui, sans-serif', '#a6adc8');
            break;

        case GAME_STATES.PLAYING:
            drawCenteredText('Playing...', canvas.height / 2, '20px system-ui, sans-serif', '#cdd6f4');
            break;

        case GAME_STATES.WIN:
            drawCenteredText('YOU WIN!', canvas.height / 2 - 30, 'bold 42px system-ui, sans-serif', '#a6e3a1');
            drawCenteredText('Press Enter, R, or Click to Play Again', canvas.height / 2 + 20, '20px system-ui, sans-serif', '#a6adc8');
            break;

        case GAME_STATES.LOSE:
            drawCenteredText('GAME OVER', canvas.height / 2 - 30, 'bold 42px system-ui, sans-serif', '#f38ba8');
            drawCenteredText('Press Enter, R, or Click to Try Again', canvas.height / 2 + 20, '20px system-ui, sans-serif', '#a6adc8');
            break;
    }
}

function gameLoop(timestamp) {
    if (lastTime === 0) {
        lastTime = timestamp;
    }

    const rawDt = (timestamp - lastTime) / 1000;
    const dt = Math.min(rawDt, MAX_DELTA_TIME);
    lastTime = timestamp;

    update(dt);
    render();
    input.endFrame();

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
