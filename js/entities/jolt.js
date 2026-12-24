export class JoltSystem {
    constructor() {
        this.warningDuration = 1.2; // seconds of warning before jolt hits
        this.flashDuration = 0.25;
        this.reset();
    }

    reset() {
        this.cooldown = this._randomCooldown();
        this.warningTimer = 0;
        this.flashTimer = 0;
        this.direction = 1; // -1 = left, 1 = right
        this.isWarning = false;
    }

    _randomCooldown() {
        return 3.5 + Math.random() * 3.0;
    }

    update(dt, platform) {
        if (this.flashTimer > 0) {
            this.flashTimer = Math.max(0, this.flashTimer - dt);
        }

        if (this.isWarning) {
            this.warningTimer -= dt;
            if (this.warningTimer <= 0) {
                this.isWarning = false;
                this.flashTimer = this.flashDuration;
                const joltStrength = 3.2 + Math.random() * 1.2;
                platform.applyJolt(this.direction * joltStrength);
                this.cooldown = this._randomCooldown();
            }
        } else {
            this.cooldown -= dt;
            if (this.cooldown <= 0) {
                this.isWarning = true;
                this.warningTimer = this.warningDuration;
                this.direction = Math.random() < 0.5 ? -1 : 1;
            }
        }
    }

    render(ctx, canvasWidth) {
        if (this.isWarning) {
            const pulse = 0.5 + 0.5 * Math.sin(this.warningTimer * 18);
            ctx.save();
            ctx.globalAlpha = 0.55 + 0.45 * pulse;

            const arrow = this.direction < 0 ? '<< JOLT LEFT <<' : '>> JOLT RIGHT >>';
            ctx.fillStyle = '#f9e2af';
            ctx.font = 'bold 20px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`! WARNING: ${arrow} !`, canvasWidth / 2, 42);

            ctx.restore();
        }

        if (this.flashTimer > 0) {
            ctx.save();
            ctx.globalAlpha = (this.flashTimer / this.flashDuration) * 0.25;
            ctx.fillStyle = '#f38ba8';
            ctx.fillRect(0, 0, canvasWidth, 12);
            ctx.restore();
        }
    }
}
