export class GimbalRings {
    constructor(x, y, baseRadius = 72) {
        this.x = x;
        this.y = y;
        this.baseRadius = baseRadius;

        this.precessionAngle = 0;
        this.precessionRate = 1.2; // rad/s
        this.innerSpin = 0;
        this.innerSpinRate = 3.5; // rad/s
        this.tiltAngle = 0;
        this.selectedRing = 0;
    }

    reset() {
        this.precessionAngle = 0;
        this.innerSpin = 0;
        this.tiltAngle = 0;
        this.selectedRing = 0;
    }

    update(dt, platformAngle = 0) {
        // Platform tilt induces additional precession speed
        const inducedPrecession = platformAngle * 2.5;
        this.precessionAngle += (this.precessionRate + inducedPrecession) * dt;
        this.innerSpin += this.innerSpinRate * dt;

        // Smoothly follow platform tilt
        this.tiltAngle += (platformAngle - this.tiltAngle) * Math.min(1, 6 * dt);
    }

    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.tiltAngle);

        const rings = [
            { radius: this.baseRadius, phase: this.precessionAngle, color: '#88c0d0', width: 4 },
            { radius: this.baseRadius * 0.76, phase: this.precessionAngle * 1.35 + Math.PI / 4, color: '#ebcb8b', width: 3.5 },
            { radius: this.baseRadius * 0.52, phase: this.innerSpin, color: '#bf616a', width: 3 },
        ];

        rings.forEach((ring, index) => {
            const isSelected = index === this.selectedRing;
            const scaleX = Math.max(0.18, Math.abs(Math.cos(ring.phase)));
            ctx.save();
            ctx.strokeStyle = ring.color;
            ctx.lineWidth = isSelected ? ring.width + 2 : ring.width;
            if (isSelected) {
                ctx.shadowColor = ring.color;
                ctx.shadowBlur = 12;
            }
            ctx.beginPath();
            ctx.ellipse(0, 0, ring.radius * scaleX, ring.radius, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Pivot pins at top and bottom of each ring
            ctx.fillStyle = '#eceff4';
            ctx.beginPath();
            ctx.arc(0, -ring.radius, 3, 0, Math.PI * 2);
            ctx.arc(0, ring.radius, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        // Central gyroscope core
        ctx.fillStyle = '#e5e9f0';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}
