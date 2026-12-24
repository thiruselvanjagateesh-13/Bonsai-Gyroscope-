export class Level1Guide {
    constructor() {
        this.prompts = [
            { start: 0, end: 5, text: 'Level 1: Calm Terrace — Use A / D or Arrow Keys to balance the platform' },
            { start: 5, end: 11, text: 'Click a switch or press 1, 2, 3 to select a gimbal ring' },
            { start: 11, end: 18, text: 'Keep the platform level to recover stability' },
            { start: 18, end: 30, text: 'Watch for jolt warnings and counter-tilt gently' },
        ];
        this.reset();
    }

    reset() {
        this.elapsed = 0;
    }

    update(dt) {
        this.elapsed += dt;
    }

    render(ctx, canvasWidth) {
        const current = this.prompts.find((p) => this.elapsed >= p.start && this.elapsed < p.end);
        if (!current) return;

        ctx.save();
        ctx.fillStyle = 'rgba(30, 36, 54, 0.78)';
        ctx.beginPath();
        ctx.roundRect(canvasWidth / 2 - 280, 68, 560, 30, 6);
        ctx.fill();

        ctx.fillStyle = '#d8dee9';
        ctx.font = '14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(current.text, canvasWidth / 2, 83);
        ctx.restore();
    }
}
