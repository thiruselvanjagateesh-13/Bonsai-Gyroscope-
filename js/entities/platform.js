export class TiltingPlatform {
    constructor(x, y, width = 260, height = 16) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.angle = 0;
        this.maxAngle = Math.PI / 6; // 30 degrees
        this.tiltSpeed = 2.2; // radians per second
    }

    reset() {
        this.angle = 0;
    }

    update(dt, input) {
        let tiltDir = 0;
        if (input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA')) {
            tiltDir -= 1;
        }
        if (input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD')) {
            tiltDir += 1;
        }

        if (tiltDir !== 0) {
            this.angle += tiltDir * this.tiltSpeed * dt;
        } else {
            // Gently return toward level when no input is pressed
            const returnSpeed = 1.5 * dt;
            if (Math.abs(this.angle) <= returnSpeed) {
                this.angle = 0;
            } else {
                this.angle -= Math.sign(this.angle) * returnSpeed;
            }
        }

        this.angle = Math.max(-this.maxAngle, Math.min(this.maxAngle, this.angle));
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
