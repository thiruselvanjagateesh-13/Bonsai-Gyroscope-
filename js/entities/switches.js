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
    }

    getActiveSwitch() {
        return this.switches[this.selectedIndex];
    }

    update(input) {
        for (const sw of this.switches) {
            if (input.wasKeyPressed(sw.key)) {
                this.selectedIndex = sw.index;
            }
        }

        if (input.mouse.wasClicked) {
            const { x: mx, y: my } = input.mouse;
            for (const sw of this.switches) {
                if (
                    mx >= sw.x &&
                    mx <= sw.x + this.buttonWidth &&
                    my >= sw.y &&
                    my <= sw.y + this.buttonHeight
                ) {
                    this.selectedIndex = sw.index;
                    break;
                }
            }
        }
    }

    render(ctx) {
        for (const sw of this.switches) {
            const isSelected = sw.index === this.selectedIndex;

            ctx.fillStyle = isSelected ? sw.color : '#2e3440';
            ctx.strokeStyle = sw.color;
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.roundRect(sw.x, sw.y, this.buttonWidth, this.buttonHeight, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = isSelected ? '#1e2436' : '#eceff4';
            ctx.font = 'bold 13px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sw.label, sw.x + this.buttonWidth / 2, sw.y + this.buttonHeight / 2);
        }
        ctx.textBaseline = 'alphabetic';
    }
}
