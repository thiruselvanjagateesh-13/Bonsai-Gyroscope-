export class TiltingPlatform {
    constructor(x, y, width = 260, height = 16) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.angle = 0;
        this.angularVelocity = 0;
        this.maxAngle = Math.PI / 6; // 30 degrees
        this.angularAccel = 9.0; // rad/s^2
        this.damping = 4.5; // exponential damping factor
        this.restoringStrength = 3.0; // spring-back toward level
    }

    reset() {
        this.angle = 0;
        this.angularVelocity = 0;
    }

    applyJolt(impulse) {
        this.angularVelocity += impulse;
    }

    update(dt, input) {
        let tiltDir = 0;
        if (input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA')) {
            tiltDir -= 1;
        }
        if (input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD')) {
            tiltDir += 1;
        }

        // Apply input torque
        this.angularVelocity += tiltDir * this.angularAccel * dt;

        // Apply restoring force toward level when no input is held
        if (tiltDir === 0) {
            this.angularVelocity -= this.angle * this.restoringStrength * dt;
        }

        // Frame-rate independent damping
        this.angularVelocity *= Math.exp(-this.damping * dt);

        // Integrate angle
        this.angle += this.angularVelocity * dt;

        // Clamp angle and zero out velocity at limits
        if (this.angle > this.maxAngle) {
            this.angle = this.maxAngle;
            this.angularVelocity = 0;
        } else if (this.angle < -this.maxAngle) {
            this.angle = -this.maxAngle;
            this.angularVelocity = 0;
        }
    }

    render(ctx) {
        // Draw fulcrum / pivot base
        ctx.fillStyle = '#d8dee9';
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - 16, this.y + 26);
        ctx.lineTo(this.x + 16, this.y + 26);
        ctx.closePath();
        ctx.fill();

        // Draw tilting plank
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillStyle = '#c49a6c';
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        ctx.strokeStyle = '#8c6239';
        ctx.lineWidth = 2;
        ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);

        // Center pivot pin
        ctx.fillStyle = '#2e3440';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}
