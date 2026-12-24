export class StabilityMeter {
    constructor(targetTime = 30) {
        this.maxStability = 100;
        this.targetTime = targetTime;
        this.dangerAngle = 0.28; // ~16 degrees
        this.safeAngle = 0.12;   // ~7 degrees
        this.reset();
    }

    reset() {
        this.stability = this.maxStability;
        this.elapsedTime = 0;
    }

    update(dt, platformAngle) {
        this.elapsedTime += dt;
        const absAngle = Math.abs(platformAngle);

        if (absAngle > this.dangerAngle) {
            const excess = (absAngle - this.dangerAngle) / (Math.PI / 6 - this.dangerAngle);
            const drainRate = 22 + excess * 35; // 22 to 57 per second
            this.stability = Math.max(0, this.stability - drainRate * dt);
        } else if (absAngle < this.safeAngle) {
            this.stability = Math.min(this.maxStability, this.stability + 8 * dt);
        }
    }

    isLost() {
        return this.stability <= 0;
    }

    isWon() {
        return this.elapsedTime >= this.targetTime && this.stability > 0;
    }

    render(ctx, canvasWidth) {
        const barWidth = 220;
        const barHeight = 16;
        const x = 24;
        const y = 24;

        // Label
        ctx.fillStyle = '#eceff4';
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`STABILITY: ${Math.ceil(this.stability)}%`, x, y - 6);

        // Background
        ctx.fillStyle = '#2e3440';
        ctx.fillRect(x, y, barWidth, barHeight);

        // Fill color based on stability
        const ratio = this.stability / this.maxStability;
        let fillColor = '#a6e3a1';
        if (ratio < 0.3) {
            fillColor = '#f38ba8';
        } else if (ratio < 0.6) {
            fillColor = '#f9e2af';
        }

        ctx.fillStyle = fillColor;
        ctx.fillRect(x, y, barWidth * ratio, barHeight);

        // Border
        ctx.strokeStyle = '#4c566a';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, barWidth, barHeight);

        // Survival timer on top-right
        const remaining = Math.max(0, this.targetTime - this.elapsedTime);
        ctx.fillStyle = '#eceff4';
        ctx.font = 'bold 15px system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`TIME LEFT: ${remaining.toFixed(1)}s`, canvasWidth - 24, y + 13);
    }
}
