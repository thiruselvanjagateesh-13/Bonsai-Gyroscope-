import { InputHandler } from './utils/input.js';
import { drawBonsaiTerrace } from './entities/terrace.js';
import { TiltingPlatform } from './entities/platform.js';
import { GimbalRings } from './entities/gimbal.js';
import { RingSwitches } from './entities/switches.js';
import { JoltSystem } from './entities/jolt.js';
import { StabilityMeter } from './entities/stability.js';
import { Level1Guide } from './entities/level1.js';
import { EmpSystem } from './entities/emp.js';
import { BranchKnots } from './entities/knots.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const input = new InputHandler(canvas);
const platform = new TiltingPlatform(canvas.width / 2, canvas.height - 180);
const gimbal = new GimbalRings(canvas.width / 2, canvas.height - 290);
const ringSwitches = new RingSwitches(canvas.width / 2, canvas.height - 52);
const joltSystem = new JoltSystem();
const stabilityMeter = new StabilityMeter(30);
const level1Guide = new Level1Guide();
const empSystem = new EmpSystem(gimbal.x, gimbal.y);
const branchKnots = new BranchKnots();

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
    platform.reset();
    gimbal.reset();
    ringSwitches.reset();
    joltSystem.reset();
    stabilityMeter.reset();
    level1Guide.reset();
    empSystem.reset();
    branchKnots.reset();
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
            level1Guide.update(dt);
            ringSwitches.update(input, dt);
            empSystem.update(dt, ringSwitches);
            gimbal.selectedRing = ringSwitches.selectedIndex;
            joltSystem.update(dt, platform);
            platform.update(dt, input);
            gimbal.update(dt, platform.angle);
            branchKnots.update(dt, platform, gimbal, stabilityMeter);
            stabilityMeter.update(dt, platform.angle);

            if (stabilityMeter.isLost()) {
                setState(GAME_STATES.LOSE);
            } else if (stabilityMeter.isWon()) {
                setState(GAME_STATES.WIN);
            }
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
    drawBonsaiTerrace(ctx, canvas.width, canvas.height);

    switch (currentState) {
        case GAME_STATES.MENU:
            drawCenteredText('2D GAME', canvas.height / 2 - 30, 'bold 42px system-ui, sans-serif', '#cdd6f4');
            drawCenteredText('Press Enter, Space, or Click to Start', canvas.height / 2 + 20, '20px system-ui, sans-serif', '#a6adc8');
            break;

        case GAME_STATES.PLAYING:
            platform.render(ctx);
            branchKnots.render(ctx, platform);
            gimbal.render(ctx);
            ringSwitches.render(ctx);
            joltSystem.render(ctx, canvas.width);
            empSystem.render(ctx);
            stabilityMeter.render(ctx, canvas.width);
            level1Guide.render(ctx, canvas.width);

            const activeSw = ringSwitches.getActiveSwitch();
            ctx.fillStyle = activeSw.color;
            ctx.font = 'bold 14px system-ui, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(`ACTIVE: ${activeSw.label}`, canvas.width - 24, 58);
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
