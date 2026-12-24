export class EmpSystem {
    constructor(originX, originY) {
        this.originX = originX;
        this.originY = originY;
        this.lockDuration = 4.0;
        this.pulseDuration = 0.6;
        this.reset();
    }

    reset() {
        this.cooldown = this._randomCooldown();
        this.pulseTimer = 0;
    }

    _randomCooldown() {
        return 7.0 + Math.random() * 4.0;
    }

    update(dt, ringSwitches) {
        if (this.pulseTimer > 0) {
            this.pulseTimer = Math.max(0, this.pulseTimer - dt);
        }

        this.cooldown -= dt;
        if (this.cooldown <= 0) {
            ringSwitches.lockSwitch(ringSwitches.lastUsedIndex, this.lockDuration);
            this.pulseTimer = this.pulseDuration;
            this.cooldown = this._randomCooldown();
        }
    }

    render(ctx) {
        if (this.pulseTimer <= 0) return;

        const progress = 1 - this.pulseTimer / this.pulseDuration;
        const radius = 30 + progress * 260;

        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.75;
        ctx.strokeStyle = '#89dceb';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(this.originX, this.originY, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#89dceb';
        ctx.font = 'bold 14px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EMP PULSE! Last switch locked', this.originX, this.originY - 95);
        ctx.restore();
    }
}
