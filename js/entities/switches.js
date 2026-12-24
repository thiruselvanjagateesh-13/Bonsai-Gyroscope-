export class RingSwitches {
    constructor(centerX, y) {
        this.selectedIndex = 0;
        this.buttonWidth = 96;
        this.buttonHeight = 34;
        this.gap = 16;

        const items = [
            { label: '1: Outer', color: '#88c0d0', key: 'Digit1' },
            { label: '2: Middle', color: '#ebcb8b', key: 'Digit2' },
            { label: '3: Inner', color: '#bf616a', key: 'Digit3' },
        ];

        const totalWidth = items.length * this.buttonWidth + (items.length - 1) * this.gap;
        const startX = centerX - totalWidth / 2;

        this.switches = items.map((item, index) => ({
            ...item,
            index,
            x: startX + index * (this.buttonWidth + this.gap),
            y,
        }));
    }

    reset() {
        this.selectedIndex = 0;
        this.lastUsedIndex = 0;
        this.lockedIndex = null;
        this.lockTimer = 0;
    }

    getActiveSwitch() {
        return this.switches[this.selectedIndex];
    }

    lockSwitch(index, duration = 4.0) {
        this.lockedIndex = index;
        this.lockTimer = duration;
        if (this.selectedIndex === index) {
            this.selectedIndex = (index + 1) % this.switches.length;
        }
    }

    update(input, dt = 0) {
        if (this.lockedIndex !== null) {
            this.lockTimer -= dt;
            if (this.lockTimer <= 0) {
                this.lockedIndex = null;
                this.lockTimer = 0;
            }
        }

        for (const sw of this.switches) {
            if (sw.index !== this.lockedIndex && input.wasKeyPressed(sw.key)) {
                this.selectedIndex = sw.index;
                this.lastUsedIndex = sw.index;
            }
        }

        if (input.mouse.wasClicked) {
            const { x: mx, y: my } = input.mouse;
            for (const sw of this.switches) {
                if (
                    sw.index !== this.lockedIndex &&
                    mx >= sw.x &&
                    mx <= sw.x + this.buttonWidth &&
                    my >= sw.y &&
                    my <= sw.y + this.buttonHeight
                ) {
                    this.selectedIndex = sw.index;
                    this.lastUsedIndex = sw.index;
                    break;
                }
            }
        }
    }

    render(ctx) {
        for (const sw of this.switches) {
            const isSelected = sw.index === this.selectedIndex;
            const isLocked = sw.index === this.lockedIndex;

            ctx.fillStyle = isLocked ? '#1e2436' : isSelected ? sw.color : '#2e3440';
            ctx.strokeStyle = isLocked ? '#5e6a82' : sw.color;
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.roundRect(sw.x, sw.y, this.buttonWidth, this.buttonHeight, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = isLocked ? '#f38ba8' : isSelected ? '#1e2436' : '#eceff4';
            ctx.font = 'bold 13px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const text = isLocked ? `LOCKED ${Math.ceil(this.lockTimer)}s` : sw.label;
            ctx.fillText(text, sw.x + this.buttonWidth / 2, sw.y + this.buttonHeight / 2);

            if (isLocked) {
                // Pulsing lock border effect
                ctx.save();
                ctx.strokeStyle = '#f38ba8';
                ctx.lineWidth = 2;
                ctx.setLineDash([4, 4]);
                ctx.strokeRect(sw.x - 3, sw.y - 3, this.buttonWidth + 6, this.buttonHeight + 6);
                ctx.restore();
            }
        }
        ctx.textBaseline = 'alphabetic';
    }
}
