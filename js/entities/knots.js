export class BranchKnots {
    constructor() {
        this.spawnInterval = 3.2;
        this.maxKnots = 4;
        this.reset();
    }

    reset() {
        this.knots = [];
        this.spawnTimer = 2.0;
    }

    update(dt, platform, gimbal, stabilityMeter) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0 && this.knots.length < this.maxKnots) {
            const halfWidth = platform.width * 0.42;
            this.knots.push({
                offsetX: (Math.random() * 2 - 1) * halfWidth,
                radius: 4,
                maxRadius: 18,
                growRate: 3.5, // px per second
            });
            this.spawnTimer = this.spawnInterval;
        }

        const cos = Math.cos(platform.angle);
        const sin = Math.sin(platform.angle);

        for (let i = this.knots.length - 1; i >= 0; i--) {
            const knot = this.knots[i];
            knot.radius = Math.min(knot.maxRadius, knot.radius + knot.growRate * dt);

            // World position of the knot on top of the tilting platform
            const localY = -(platform.height / 2 + knot.radius);
            const worldX = platform.x + knot.offsetX * cos - localY * sin;
            const worldY = platform.y + knot.offsetX * sin + localY * cos;

            // Circle-circle collision check against gimbal rings
            const dx = worldX - gimbal.x;
            const dy = worldY - gimbal.y;
            const dist = Math.hypot(dx, dy);
            const innerHitRadius = knot.radius + gimbal.baseRadius * 0.52;
            const canopyRadius = knot.radius + gimbal.baseRadius;

            // Prune knot if the spinning canopy ring (index 0) is active and touches it
            if (gimbal.selectedRing === 0 && dist < canopyRadius && dist >= innerHitRadius) {
                stabilityMeter.stability = Math.min(stabilityMeter.maxStability, stabilityMeter.stability + 3);
                this.knots.splice(i, 1);
                continue;
            }

            if (dist < innerHitRadius || knot.radius >= knot.maxRadius) {
                if (dist < innerHitRadius) {
                    stabilityMeter.stability = Math.max(0, stabilityMeter.stability - 8);
                    platform.applyJolt((knot.offsetX >= 0 ? 1 : -1) * 1.4);
                }
                this.knots.splice(i, 1);
            }
        }
    }

    render(ctx, platform) {
        ctx.save();
        ctx.translate(platform.x, platform.y);
        ctx.rotate(platform.angle);

        for (const knot of this.knots) {
            const y = -(platform.height / 2 + knot.radius);

            ctx.fillStyle = '#6b4c35';
            ctx.beginPath();
            ctx.arc(knot.offsetX, y, knot.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#4a3525';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Inner bark ring
            ctx.beginPath();
            ctx.arc(knot.offsetX, y, knot.radius * 0.5, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.restore();
    }
}
