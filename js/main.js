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
import { ParticleSystem } from './entities/particles.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const input = new InputHandler(canvas);
const gimbal = new GimbalRings(canvas.width / 2, canvas.height - 290);
const ringSwitches = new RingSwitches(canvas.width / 2, canvas.height - 52);
const joltSystem = new JoltSystem();
const stabilityMeter = new StabilityMeter(30);
const level1Guide = new Level1Guide();
const empSystem = new EmpSystem(gimbal.x, gimbal.y);
const branchKnots = new BranchKnots();
const particles = new ParticleSystem();

let currentLevel = 1;
let platforms = [];
let transitionTimer = 0;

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

function setupLevel(level) {
    currentLevel = level;
    if (level === 1) {
        platforms = [new TiltingPlatform(canvas.width / 2, canvas.height - 180, 260, 16)];
        stabilityMeter.targetTime = 30;
    } else {
        platforms = [
            new TiltingPlatform(canvas.width * 0.32, canvas.height - 175, 200, 16),
            new TiltingPlatform(canvas.width * 0.68, canvas.height - 215, 200, 16),
        ];
        stabilityMeter.targetTime = 35;
    }
}

function resetGame(level = 1) {
    setupLevel(level);
    for (const p of platforms) p.reset();
    gimbal.reset();
    ringSwitches.reset();
    joltSystem.reset();
    stabilityMeter.reset();
    level1Guide.reset();
    empSystem.reset();
    branchKnots.reset();
    particles.reset();
    transitionTimer = 1.2;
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
            if (input.wasKeyPressed('KeyR')) {
                resetGame(currentLevel);
                break;
            }
            if (transitionTimer > 0) {
                transitionTimer = Math.max(0, transitionTimer - dt);
            }
            if (currentLevel === 1) {
                level1Guide.update(dt);
            }
            ringSwitches.update(input, dt);
            empSystem.update(dt, ringSwitches);
            gimbal.selectedRing = ringSwitches.selectedIndex;

            for (const p of platforms) {
                joltSystem.update(dt, p);
                p.update(dt, input);
                branchKnots.update(dt, p, gimbal, stabilityMeter);
            }

            gimbal.update(dt, platforms[0].angle);
            stabilityMeter.update(dt, platforms[0].angle);
            particles.update(dt);

            if (Math.random() < 0.08) {
                particles.emit(110 + Math.random() * 40, canvas.height - 190, '#a6e3a1', 1, 25);
            }

            if (stabilityMeter.isLost()) {
                setState(GAME_STATES.LOSE);
            } else if (stabilityMeter.isWon()) {
                setState(GAME_STATES.WIN);
            }
            break;

        case GAME_STATES.WIN:
            if (input.wasKeyPressed('Enter') || input.wasKeyPressed('KeyR') || input.mouse.wasClicked) {
                resetGame(currentLevel === 1 ? 2 : 1);
            }
            break;

        case GAME_STATES.LOSE:
            if (input.wasKeyPressed('Enter') || input.wasKeyPressed('KeyR') || input.mouse.wasClicked) {
                resetGame(currentLevel);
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
            for (const p of platforms) {
                p.render(ctx);
                branchKnots.render(ctx, p);
            }
            gimbal.render(ctx);
            ringSwitches.render(ctx);
            joltSystem.render(ctx, canvas.width);
            empSystem.render(ctx);
            particles.render(ctx);
            stabilityMeter.render(ctx, canvas.width);
            if (currentLevel === 1) {
                level1Guide.render(ctx, canvas.width);
            } else {
                drawCenteredText('LEVEL 2: DUAL PLATFORMS', 36, 'bold 15px system-ui, sans-serif', '#f9e2af');
            }

            const activeSw = ringSwitches.getActiveSwitch();
            ctx.fillStyle = activeSw.color;
            ctx.font = 'bold 14px system-ui, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(`ACTIVE: ${activeSw.label}`, canvas.width - 24, 58);

            if (transitionTimer > 0) {
                ctx.save();
                ctx.globalAlpha = Math.min(1, transitionTimer / 0.6);
                ctx.fillStyle = 'rgba(30, 36, 54, 0.7)';
                ctx.fillRect(0, canvas.height / 2 - 44, canvas.width, 88);
                const title = currentLevel === 1 ? 'LEVEL 1: CALM TERRACE' : 'LEVEL 2: DUAL PLATFORMS';
                drawCenteredText(title, canvas.height / 2 + 8, 'bold 28px system-ui, sans-serif', '#eceff4');
                ctx.restore();
            }
            break;

        case GAME_STATES.WIN:
            drawCenteredText(
                currentLevel === 1 ? 'LEVEL 1 COMPLETE!' : 'YOU WIN!',
                canvas.height / 2 - 30,
                'bold 42px system-ui, sans-serif',
                '#a6e3a1'
            );
            drawCenteredText(
                currentLevel === 1 ? 'Press Enter, R, or Click for Level 2' : 'Press Enter, R, or Click to Play Again',
                canvas.height / 2 + 20,
                '20px system-ui, sans-serif',
                '#a6adc8'
            );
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
