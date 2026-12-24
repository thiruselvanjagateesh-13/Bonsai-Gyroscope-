import { InputHandler } from './utils/input.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const input = new InputHandler(canvas);

const MAX_DELTA_TIME = 0.1; // Cap delta time at 100ms to prevent large jumps on tab switch
let lastTime = 0;

function update(dt) {
    // Update game state using delta time (in seconds) and input
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#1e1e2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Placeholder text
    ctx.fillStyle = '#cdd6f4';
    ctx.font = '20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('2D Game Ready', canvas.width / 2, canvas.height / 2);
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
